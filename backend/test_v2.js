const mongoose = require('mongoose');
if (!process.env.MONGO_URI) {
  require('dotenv').config();
}
console.log('🔗 Connecting to:', process.env.MONGO_URI);
const Order = require('./models/Order');
const Wallet = require('./models/Wallet');
const Ledger = require('./models/Ledger');
const { createOrder } = require('./services/orderService');
const connectDB = require('./config/db');
const { handlePayment } = require('./workers/paymentHandler');

async function testV2() {
  await connectDB();
  console.log('🧪 Starting v2 Consistency Verification...');

  const buyerId = new mongoose.Types.ObjectId();
  const sellerId = new mongoose.Types.ObjectId();
  const idempotencyKey = `test-key-${Date.now()}`;

  try {
    // 1. Test Idempotency
    console.log('1️⃣ Testing Idempotency (Order Creation)...');
    
    // Bypass cart for direct test or run a full flow would be better?
    // Let's at least check if the logic traps duplicate keys.
    const mockOrders = [{ _id: new mongoose.Types.ObjectId() }];
    const Idempotency = require('./models/Idempotency');
    
    await Idempotency.create({ key: idempotencyKey, result: mockOrders });
    
    // This should return the same mockOrders
    const result = await createOrder(buyerId, idempotencyKey);
    
    if (result[0]._id.toString() === mockOrders[0]._id.toString()) {
      console.log('✅ Idempotency check PASSED.');
    } else {
      console.error('❌ Idempotency check FAILED.');
    }

    const orderId = mockOrders[0]._id;

    // 2. Test Ledger Consistency
    console.log('2️⃣ Testing Double-Entry Ledger...');
    await handlePayment({
      userId: sellerId,
      amount: 1000,
      orderId: orderId,
      type: 'escrow'
    });

    const ledgerEntries = await Ledger.find({ referenceId: orderId });
    if (ledgerEntries.length === 2) {
      console.log('✅ Double-entry Ledger check PASSED.');
    } else {
      console.error(`❌ Double-entry Ledger check FAILED (Entries: ${ledgerEntries.length})`);
    }

    // 3. Test Wallet Consistency
    const wallet = await Wallet.findOne({ userId: sellerId });
    if (wallet && wallet.pendingBalance === 1000) {
      console.log('✅ Wallet pending balance check PASSED.');
    } else {
      console.error(`❌ Wallet check FAILED`);
    }

  } catch (err) {
    console.error('💥 Test Suite failed:', err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

testV2();
