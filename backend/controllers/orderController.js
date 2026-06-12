const orderService = require('../services/orderService');
const { formatResponse } = require('../dtos/responseFormatter');

/**
 * Order Controller (v11.2)
 * Expanded to support full cart checkout (multi-item).
 */
const createOrder = async (req, res, next) => {
  try {
    const { items, totalPrice } = req.body;
    
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json(formatResponse({ 
        success: false, 
        error: 'Order must contain at least one item', 
        traceId: req.traceId 
      }));
    }

    const result = await orderService.createOrder({
      buyerId: req.user.id,
      sellerId: items[0].sellerId || '507f1f77bcf86cd799439012', // Fallback to Mock Seller
      items: items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      })),
      totalPrice: totalPrice || items.reduce((sum, i) => sum + (i.price * i.quantity), 0)
    }, req.traceId);

    res.status(201).json(
      formatResponse({
        data: {
          orderId: result._id,
          status: 'pending'
        },
        traceId: req.traceId
      })
    );
  } catch (err) {
    next(err);
  }
};

const getOrder = async (req, res, next) => {
  try {
    const order = await orderService.getOrder(req.params.id);
    if (!order) return res.status(404).json(formatResponse({ success: false, error: 'Order not found', traceId: req.traceId }));

    res.json(
      formatResponse({
        data: {
          orderId: order._id,
          status: order.status,
          amount: order.totalPrice,
          items: order.items,
          createdAt: order.createdAt
        },
        traceId: req.traceId
      })
    );
  } catch (err) {
    next(err);
  }
};

const payOrder = async (req, res, next) => {
  try {
    const result = await orderService.payOrder(req.params.id, req.user.id, req.traceId);
    
    res.json(
      formatResponse({
        data: result,
        traceId: req.traceId
      })
    );
  } catch (err) {
    next(err);
  }
};

module.exports = { createOrder, getOrder, payOrder };
