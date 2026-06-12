const mongoose = require('mongoose');
const Wallet = require('../models/Wallet');
const Order = require('../models/Order');
const Idempotency = require('../models/Idempotency');
const { createEntry } = require('../services/ledgerService');
const { getBreaker } = require('../utils/circuitBreaker');
const { trace } = require('../utils/tracing');

const paymentBreaker = getBreaker('payment_ledger', { threshold: 5, cooldown: 30000 });

/**
 * v10.1 Deterministic Atomic Payment Handler
 * Implements strict check-and-mutate atomicity.
 */
async function handlePayment(event) {
  const { id, traceId, payload } = event;
  
  return await paymentBreaker.execute(async () => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      // 1. ATOMIC IDEMPOTENCY CHECK
      const existing = await Idempotency.findOne({ key: id }).session(session);
      if (existing) {
        await session.abortTransaction();
        trace(id, 'EVENT_PROCESSED', { traceId, status: 'cached' });
        return existing.result;
      }

      // 2. TRANSACTIONAL BUSINESS LOGIC
      const wallet = await Wallet.findOneAndUpdate(
        { userId: payload.sellerId },
        { $inc: { balance: payload.amount } },
        { session, upsert: true, new: true }
      );

      await createEntry(session, {
        transactionId: id,
        debitAccount: 'escrow_system',
        creditAccount: `wallet_${payload.sellerId}`,
        amount: payload.amount,
        reference: `trace_${traceId}`,
      });

      // 2.5 ATOMIC ORDER SETTLEMENT
      await Order.findByIdAndUpdate(payload.orderId, { 
        status: 'completed' 
      }, { session });

      // 3. ATOMIC IDEMPOTENCY RECORD
      const result = {
        success: true,
        traceId,
        transactionId: id,
        newBalance: wallet.balance
      };

      await Idempotency.create([{
        key: id,
        status: 'success',
        result,
      }], { session });

      await session.commitTransaction();
      return result;
    } catch (err) {
      await session.abortTransaction();
      throw err;
    } finally {
      session.endSession();
    }
  });
}

module.exports = { handlePayment };
