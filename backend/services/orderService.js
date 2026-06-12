const mongoose = require('mongoose');
const Order = require('../models/Order');
const { createEvent } = require('./outboxService');
const { trace } = require('../utils/tracing');
const { v4: uuidv4 } = require('uuid');

/**
 * v11.1 Hardened Order Service
 */
async function createOrder(data, traceId) {
  const session = await mongoose.startSession();
  session.startTransaction();

  const tid = traceId || uuidv4();

  try {
    const order = new Order({
      ...data,
      status: 'pending'
    });
    await order.save({ session });

    await createEvent(session, 'ORDER_CREATED', {
      orderId: order._id,
      buyerId: order.buyerId,
      sellerId: order.sellerId,
      amount: order.totalPrice,
      traceId: tid
    });

    await session.commitTransaction();
    trace(order._id, 'OUTBOX_CREATED', { traceId: tid });
    
    return { ...order.toObject(), traceId: tid };
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
}

/**
 * Initiate Payment Eventual Consistency
 */
async function payOrder(orderId, userId, traceId) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const order = await Order.findOne({ _id: orderId, buyerId: userId }).session(session);
    if (!order) throw new Error('Order not found');
    
    // Create async trigger for worker
    await createEvent(session, 'ORDER_PAID', {
      orderId: order._id,
      sellerId: order.sellerId || 'SELLER_001', // Default mock
      amount: order.totalPrice,
      traceId
    });

    await session.commitTransaction();
    trace(orderId, 'PAYMENT_INITIATED', { traceId });

    return { orderId, status: 'PROCESSING' };
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
}

async function getOrder(id) {
  return await Order.findById(id);
}

module.exports = { createOrder, payOrder, getOrder };
