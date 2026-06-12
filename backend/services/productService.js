const Product = require('../models/Product');

/**
 * Get all products (public)
 */
const getAllProducts = async (query = {}) => {
  const { page = 1, limit = 20, sellerId, search } = query;

  const filter = {};
  if (sellerId) filter.sellerId = sellerId;
  if (search) filter.$text = { $search: search };

  const products = await Product.find(filter)
    .populate('sellerId', 'name email')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const total = await Product.countDocuments(filter);

  return { products, total, page: parseInt(page), limit: parseInt(limit) };
};

/**
 * Get single product by ID
 */
const getProductById = async (productId) => {
  const product = await Product.findById(productId).populate('sellerId', 'name email');
  if (!product) {
    const err = new Error('Product not found');
    err.statusCode = 404;
    throw err;
  }
  return product;
};

/**
 * Create a new product (seller only)
 */
const createProduct = async (sellerId, data) => {
  const product = await Product.create({
    ...data,
    sellerId,
  });
  return product;
};

/**
 * Update a product (seller must own it)
 */
const updateProduct = async (sellerId, productId, data) => {
  const product = await Product.findById(productId);
  if (!product) {
    const err = new Error('Product not found');
    err.statusCode = 404;
    throw err;
  }

  if (product.sellerId.toString() !== sellerId.toString()) {
    const err = new Error('Not authorized to update this product');
    err.statusCode = 403;
    throw err;
  }

  // Only allow updating specific fields
  const allowedFields = ['name', 'price', 'stock', 'description', 'images'];
  allowedFields.forEach((field) => {
    if (data[field] !== undefined) {
      product[field] = data[field];
    }
  });

  await product.save();
  return product;
};

/**
 * Delete a product (seller must own it)
 */
const deleteProduct = async (sellerId, productId) => {
  const product = await Product.findById(productId);
  if (!product) {
    const err = new Error('Product not found');
    err.statusCode = 404;
    throw err;
  }

  if (product.sellerId.toString() !== sellerId.toString()) {
    const err = new Error('Not authorized to delete this product');
    err.statusCode = 403;
    throw err;
  }

  await Product.findByIdAndDelete(productId);
  return { message: 'Product deleted successfully' };
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
