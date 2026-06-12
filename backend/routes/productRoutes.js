const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Public routes
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Seller-only routes (Management)
router.get('/seller/me', protect, restrictTo('seller'), productController.getSellerProducts);
router.post('/', protect, restrictTo('seller'), productController.createProduct);
router.put('/:id', protect, restrictTo('seller'), productController.updateProduct);
router.delete('/:id', protect, restrictTo('seller'), productController.deleteProduct);

module.exports = router;
