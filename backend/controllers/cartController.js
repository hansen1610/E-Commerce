const cartService = require('../services/cartService');
const { success, error } = require('../utils/response');

/**
 * GET /api/cart
 */
const getCart = async (req, res, next) => {
  try {
    const cart = await cartService.getCart(req.user._id);
    return success(res, cart, 'Cart retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/cart
 */
const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId) {
      return error(res, 'productId is required', 400);
    }
    const cart = await cartService.addToCart(req.user._id, productId, quantity || 1);
    return success(res, cart, 'Item added to cart');
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/cart/:id
 */
const removeFromCart = async (req, res, next) => {
  try {
    const cart = await cartService.removeFromCart(req.user._id, req.params.id);
    return success(res, cart, 'Item removed from cart');
  } catch (err) {
    next(err);
  }
};

module.exports = { getCart, addToCart, removeFromCart };
