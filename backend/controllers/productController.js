const productService = require('../services/productService');
const { success } = require('../utils/response');

/**
 * GET /api/products
 */
const getAllProducts = async (req, res, next) => {
  try {
    const result = await productService.getAllProducts(req.query);
    return success(res, result, 'Products retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/products/:id
 */
const getProductById = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    return success(res, product, 'Product retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/products
 */
const createProduct = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.user._id, req.body);
    return success(res, product, 'Product created successfully', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/products/:id
 */
const updateProduct = async (req, res, next) => {
  try {
    const product = await productService.updateProduct(req.user._id, req.params.id, req.body);
    return success(res, product, 'Product updated successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/products/:id
 */
const deleteProduct = async (req, res, next) => {
  try {
    const result = await productService.deleteProduct(req.user._id, req.params.id);
    return success(res, result, 'Product deleted successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/products/seller/me
 */
const getSellerProducts = async (req, res, next) => {
  try {
    const result = await productService.getAllProducts({ sellerId: req.user.id });
    return success(res, result.products, 'Seller products retrieved successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getSellerProducts,
};
