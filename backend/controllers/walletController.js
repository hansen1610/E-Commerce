const walletService = require('../services/walletService');
const { formatResponse } = require('../dtos/responseFormatter');

/**
 * Wallet Controller (v11.1)
 */
const getWallet = async (req, res, next) => {
  try {
    const wallet = await walletService.getWallet(req.user.id);
    
    res.json(
      formatResponse({
        data: {
          balance: wallet.balance
        },
        traceId: req.traceId
      })
    );
  } catch (err) {
    next(err);
  }
};

const topUp = async (req, res, next) => {
  try {
    const { amount } = req.body;
    const wallet = await walletService.topUp(req.user.id, amount || 1000);
    
    res.json(
      formatResponse({
        data: {
          balance: wallet.balance
        },
        traceId: req.traceId
      })
    );
  } catch (err) {
    next(err);
  }
};

module.exports = { getWallet, topUp };
