const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.post('/', orderController.createOrder);
router.get('/:id', orderController.getOrder);
router.post('/:id/pay', orderController.payOrder);

module.exports = router;
