const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/role');

// All cart routes require buyer authentication
router.use(authenticate, authorize('buyer'));

router.get('/', cartController.getCart);
router.post('/', cartController.addToCart);
router.delete('/:id', cartController.removeFromCart);

module.exports = router;
