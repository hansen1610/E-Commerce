const Wallet = require('../models/Wallet');

/**
 * v11.1 Wallet Service
 */
async function getWallet(userId) {
  const wallet = await Wallet.findOne({ userId });
  return wallet || { userId, balance: 0 };
}

async function topUp(userId, amount) {
  let wallet = await Wallet.findOne({ userId });
  if (!wallet) {
    wallet = new Wallet({ userId, balance: 0 });
  }
  wallet.balance += amount;
  await wallet.save();
  return wallet;
}

module.exports = { getWallet, topUp };
