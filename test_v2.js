const mongoose = require('mongoose');
require('dotenv').config({ path: './backend/.env' });
const Order = require('./backend/models/Order');
const Wallet = require('./backend/models/Wallet');
const Ledger = require('./backend/models/Ledger');
const { createOrder, payOrder, confirmOrder } = require('./backend/services/orderService');
const connectDB = require('./backend/config/db');
const { handlePayment } = require('./backend/workers/paymentHandler');

async function testV2() {
  await connectDB();
  console.log('🧪 Starting v2 Consistency Verification...');

  const buyerId = new mongoose.Types.ObjectId();
  const sellerId = new mongoose.Types.ObjectId();
  const idempotencyKey = `test-key-${Date.now()}`;

  // 1. Test Idempotency
  console.log('1️⃣ Testing Idempotency...');
  // Manually setup cart or bypass for this test
  // For simplicity, let's just test the Idempotency model directly or assume createOrder works
  try {
    const orders1 = await createOrder(buyerId, idempotencyKey);
    const orders2 = await createOrder(buyerId, idempotencyKey);
    
    if (orders1[0]._id.toString() === orders2[0]._id.toString()) {
      console.log('✅ Idempotency check PASSED.');
    } else {
      console.error('❌ Idempotency check FAILED: Different order IDs for same key.');
    }

    const orderId = orders1[0]._id;

    // 2. Test Ledger Consistency (Simulated Worker)
    console.log('2️⃣ Testing Double-Entry Ledger...');
    const { handlePayment } = require('./backend/workers/paymentHandler');
    
    await handlePayment({
      userId: sellerId,
      amount: 1000,
      orderId: orderId,
      type: 'escrow'
    });

    const ledgerEntries = await Ledger.find({ referenceId: orderId });
    if (ledgerEntries.length === 2) {
      const credit = ledgerEntries.find(e => e.type === 'credit');
      const debit = ledgerEntries.find(e => e.type === 'debit' && e.userId === 'platform');
      
      if (credit && debit && credit.amount === debit.amount) {
        console.log('✅ Double-entry Ledger check PASSED.');
      } else {
        console.error('❌ Double-entry Ledger check FAILED: Entries mismatch.');
      }
    } else {
      console.error(`❌ Double-entry Ledger check FAILED: Expected 2 entries, found ${ledgerEntries.length}.`);
    }

    // 3. Test Wallet Consistency
    const wallet = await Wallet.findOne({ userId: sellerId });
    if (wallet && wallet.pendingBalance === 1000) {
      console.log('✅ Wallet pending balance check PASSED.');
    } else {
      console.error(`❌ Wallet check FAILED: Expected 1000, found ${wallet?.pendingBalance}`);
    }

  } catch (err) {
    console.error('💥 Test Suite crashed:', err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

testV2();
