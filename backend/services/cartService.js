const Cart = require('../models/Cart');
const Product = require('../models/Product');

/**
 * Get user's cart with populated product details
 */
const getCart = async (userId) => {
  let cart = await Cart.findOne({ userId }).populate('items.productId', 'name price stock images');
  if (!cart) {
    cart = await Cart.create({ userId });
  }
  return cart;
};

/**
 * Add item to cart (upsert — if product exists, update quantity)
 */
const addToCart = async (userId, productId, quantity = 1) => {
  // Validate product exists and has stock
  const product = await Product.findById(productId);
  if (!product) {
    const err = new Error('Product not found');
    err.statusCode = 404;
    throw err;
  }
  if (product.stock < quantity) {
    const err = new Error(`Insufficient stock. Available: ${product.stock}`);
    err.statusCode = 400;
    throw err;
  }

  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }

  // Check if product already in cart
  const existingItem = cart.items.find(
    (item) => item.productId.toString() === productId.toString()
  );

  if (existingItem) {
    existingItem.quantity = quantity;
  } else {
    cart.items.push({ productId, quantity });
  }

  await cart.save();
  return cart.populate('items.productId', 'name price stock images');
};

/**
 * Remove item from cart by productId
 */
const removeFromCart = async (userId, productId) => {
  const cart = await Cart.findOne({ userId });
  if (!cart) {
    const err = new Error('Cart not found');
    err.statusCode = 404;
    throw err;
  }

  cart.items = cart.items.filter((item) => item.productId.toString() !== productId.toString());
  await cart.save();
  return cart.populate('items.productId', 'name price stock images');
};

module.exports = { getCart, addToCart, removeFromCart };
