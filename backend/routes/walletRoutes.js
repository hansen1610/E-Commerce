const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware.protect);

router.get('/', walletController.getWallet);
router.post('/top-up', walletController.topUp);

module.exports = router;
