/**
 * ============================================================
 * MARKETPLACE BACKEND — AUTOMATED API TEST SUITE
 * ============================================================
 * Tests the complete workflow:
 * 1. Auth (register seller + buyer, login)
 * 2. Product CRUD
 * 3. Cart operations
 * 4. Full order lifecycle (create → pay → process → ship → confirm)
 * 5. Escrow correctness
 * 6. Wallet verification
 * 7. Activity tracking
 * 8. Cancel order flow
 * ============================================================
 */

const BASE_URL = 'http://localhost:5000/api';

let sellerToken = '';
let buyerToken = '';
let productId = '';
let orderId = '';
let cancelOrderId = '';

// ─── Helpers ─────────────────────────────────────

const api = async (method, path, body = null, token = null) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${path}`, options);
  const data = await res.json();
  return { status: res.status, ...data };
};

let passed = 0;
let failed = 0;

const assert = (condition, testName, detail = '') => {
  if (condition) {
    console.log(`  ✅ ${testName}`);
    passed++;
  } else {
    console.log(`  ❌ ${testName} ${detail ? `— ${detail}` : ''}`);
    failed++;
  }
};

// ─── Test Suites ─────────────────────────────────

async function testHealthCheck() {
  console.log('\n🏥 Health Check');
  const res = await api('GET', '/health');
  assert(res.success === true, 'Health endpoint returns success');
}

async function testAuth() {
  console.log('\n🔐 AUTH');

  // Register seller
  const sellerReg = await api('POST', '/auth/register', {
    name: 'Test Seller',
    email: 'seller@test.com',
    password: 'password123',
    role: 'seller',
    bankAccount: {
      bankName: 'BCA',
      accountNumber: '1234567890',
      accountHolder: 'Test Seller',
    },
  });
  assert(sellerReg.success === true, 'Register seller', JSON.stringify(sellerReg.message));
  sellerToken = sellerReg.data?.token;
  assert(!!sellerToken, 'Seller token received');

  // Register buyer
  const buyerReg = await api('POST', '/auth/register', {
    name: 'Test Buyer',
    email: 'buyer@test.com',
    password: 'password123',
    role: 'buyer',
  });
  assert(buyerReg.success === true, 'Register buyer', JSON.stringify(buyerReg.message));
  buyerToken = buyerReg.data?.token;
  assert(!!buyerToken, 'Buyer token received');

  // Login seller
  const sellerLogin = await api('POST', '/auth/login', {
    email: 'seller@test.com',
    password: 'password123',
  });
  assert(sellerLogin.success === true, 'Login seller');
  sellerToken = sellerLogin.data?.token;

  // Login buyer
  const buyerLogin = await api('POST', '/auth/login', {
    email: 'buyer@test.com',
    password: 'password123',
  });
  assert(buyerLogin.success === true, 'Login buyer');
  buyerToken = buyerLogin.data?.token;

  // Duplicate registration should fail
  const dupReg = await api('POST', '/auth/register', {
    name: 'Dup',
    email: 'seller@test.com',
    password: 'password123',
    role: 'seller',
  });
  assert(dupReg.success === false, 'Duplicate email rejected');
}

async function testProducts() {
  console.log('\n📦 PRODUCTS');

  // Create product (seller)
  const create = await api('POST', '/products', {
    name: 'Test Product',
    price: 100000,
    stock: 50,
    description: 'A test product',
    images: ['https://example.com/img.jpg'],
  }, sellerToken);
  assert(create.success === true, 'Create product (seller)', JSON.stringify(create.message));
  productId = create.data?._id;
  assert(!!productId, 'Product ID received');

  // Create second product for cancel flow
  const create2 = await api('POST', '/products', {
    name: 'Cancel Test Product',
    price: 50000,
    stock: 10,
    description: 'Product for cancel test',
  }, sellerToken);
  assert(create2.success === true, 'Create second product');

  // Get all products (public)
  const list = await api('GET', '/products');
  assert(list.success === true, 'Get all products');
  assert(list.data?.products?.length >= 1, 'Products list not empty');

  // Get single product
  const single = await api('GET', `/products/${productId}`);
  assert(single.success === true, 'Get single product');
  assert(single.data?.name === 'Test Product', 'Product name matches');

  // Update product (seller)
  const update = await api('PUT', `/products/${productId}`, {
    price: 120000,
  }, sellerToken);
  assert(update.success === true, 'Update product');
  assert(update.data?.price === 120000, 'Product price updated');

  // Buyer cannot create product
  const buyerCreate = await api('POST', '/products', {
    name: 'Buyer Product',
    price: 100,
    stock: 1,
  }, buyerToken);
  assert(buyerCreate.success === false, 'Buyer cannot create product (role guard)');
}

async function testCart() {
  console.log('\n🛒 CART');

  // Add to cart (buyer)
  const add = await api('POST', '/cart', {
    productId: productId,
    quantity: 2,
  }, buyerToken);
  assert(add.success === true, 'Add item to cart', JSON.stringify(add.message));

  // Get cart
  const cart = await api('GET', '/cart', null, buyerToken);
  assert(cart.success === true, 'Get cart');
  assert(cart.data?.items?.length === 1, 'Cart has 1 item');

  // Seller cannot use cart
  const sellerCart = await api('GET', '/cart', null, sellerToken);
  assert(sellerCart.success === false, 'Seller cannot access cart (role guard)');
}

async function testActivityTracking() {
  console.log('\n📊 ACTIVITY TRACKING');

  // Track product view
  const view = await api('POST', '/activity/view', {
    productId: productId,
  }, buyerToken);
  assert(view.success === true, 'Track product view');

  // Get activity
  const activity = await api('GET', '/activity', null, buyerToken);
  assert(activity.success === true, 'Get activity');
  assert(activity.data?.recentlyViewed?.length >= 1, 'recentlyViewed populated');
}

async function testOrderLifecycle() {
  console.log('\n📋 ORDER LIFECYCLE');

  // 1. Create order from cart (buyer)
  const create = await api('POST', '/order', null, buyerToken);
  assert(create.success === true, '1. Create order from cart', JSON.stringify(create.message));
  assert(Array.isArray(create.data), 'Returns array of orders');
  orderId = create.data?.[0]?._id;
  assert(!!orderId, 'Order ID received');
  assert(create.data?.[0]?.status === 'pending', 'Order status is pending');

  // 2. Pay order (buyer) → escrow
  const pay = await api('POST', '/order/pay', { orderId }, buyerToken);
  assert(pay.success === true, '2. Pay order', JSON.stringify(pay.message));
  assert(pay.data?.status === 'paid', 'Order status is paid');

  // 3. Process order (seller)
  const process = await api('POST', '/order/process', { orderId }, sellerToken);
  assert(process.success === true, '3. Process order (seller)');
  assert(process.data?.status === 'processing', 'Order status is processing');

  // 4. Ship order (seller)
  const ship = await api('POST', '/order/ship', { orderId }, sellerToken);
  assert(ship.success === true, '4. Ship order (seller)');
  assert(ship.data?.status === 'shipped', 'Order status is shipped');

  // 5. Confirm order (buyer) → releases escrow
  const confirm = await api('POST', '/order/confirm', { orderId }, buyerToken);
  assert(confirm.success === true, '5. Confirm order (buyer)');
  assert(confirm.data?.status === 'completed', 'Order status is completed');

  // Verify order history
  const history = await api('GET', '/order/history', null, buyerToken);
  assert(history.success === true, 'Get buyer order history');
  assert(history.data?.length >= 1, 'History has orders');
}

async function testEscrowAndWallet() {
  console.log('\n💰 ESCROW & WALLET');

  // Check seller wallet after completed order
  const wallet = await api('GET', '/wallet', null, sellerToken);
  assert(wallet.success === true, 'Get seller wallet');
  assert(wallet.data?.balance > 0, `Wallet balance > 0 (got: ${wallet.data?.balance})`);
  assert(wallet.data?.pendingBalance === 0, `Pending balance is 0 (got: ${wallet.data?.pendingBalance})`);

  const balanceBefore = wallet.data?.balance;

  // Withdraw
  const withdraw = await api('POST', '/wallet/withdraw', {
    amount: 50000,
  }, sellerToken);
  assert(withdraw.success === true, 'Withdraw from wallet');
  assert(withdraw.data?.balance === balanceBefore - 50000, 'Balance decreased after withdrawal');

  // Insufficient withdrawal
  const bigWithdraw = await api('POST', '/wallet/withdraw', {
    amount: 999999999,
  }, sellerToken);
  assert(bigWithdraw.success === false, 'Insufficient balance rejected');
}

async function testCancelFlow() {
  console.log('\n🚫 CANCEL FLOW');

  // Add product to cart for cancel test
  const products = await api('GET', '/products');
  const cancelProductId = products.data?.products?.find(p => p.name === 'Cancel Test Product')?._id;

  if (!cancelProductId) {
    console.log('  ⚠️ Cancel test product not found, skipping');
    return;
  }

  // Get stock before
  const beforeProduct = await api('GET', `/products/${cancelProductId}`);
  const stockBefore = beforeProduct.data?.stock;

  // Add to cart
  await api('POST', '/cart', { productId: cancelProductId, quantity: 3 }, buyerToken);

  // Create order
  const create = await api('POST', '/order', null, buyerToken);
  assert(create.success === true, 'Create order for cancel test');
  cancelOrderId = create.data?.[0]?._id;

  // Cancel it
  const cancel = await api('POST', '/order/cancel', { orderId: cancelOrderId }, buyerToken);
  assert(cancel.success === true, 'Cancel pending order');
  assert(cancel.data?.status === 'cancelled', 'Order status is cancelled');

  // Verify stock restored
  const afterProduct = await api('GET', `/products/${cancelProductId}`);
  const stockAfter = afterProduct.data?.stock;
  assert(stockAfter === stockBefore, `Stock restored: ${stockBefore} → ${stockAfter}`);
}

async function testForbiddenActions() {
  console.log('\n🚨 FORBIDDEN ACTIONS');

  if (!orderId) {
    console.log('  ⚠️ No order ID for forbidden tests, skipping');
    return;
  }

  // Seller cannot confirm order
  const sellerConfirm = await api('POST', '/order/confirm', { orderId }, sellerToken);
  assert(sellerConfirm.success === false, 'Seller cannot confirm order');

  // Buyer cannot ship order
  const buyerShip = await api('POST', '/order/ship', { orderId }, buyerToken);
  assert(buyerShip.success === false, 'Buyer cannot ship order');

  // Cannot cancel completed order
  const cancelCompleted = await api('POST', '/order/cancel', { orderId }, buyerToken);
  assert(cancelCompleted.success === false, 'Cannot cancel completed order');

  // Buyer cannot access wallet
  const buyerWallet = await api('GET', '/wallet', null, buyerToken);
  assert(buyerWallet.success === false, 'Buyer cannot access wallet');
}

// ─── Run All Tests ───────────────────────────────

async function runTests() {
  console.log('═══════════════════════════════════════════════');
  console.log('  🧪 MARKETPLACE BACKEND — FULL TEST SUITE');
  console.log('═══════════════════════════════════════════════');

  try {
    await testHealthCheck();
    await testAuth();
    await testProducts();
    await testCart();
    await testActivityTracking();
    await testOrderLifecycle();
    await testEscrowAndWallet();
    await testCancelFlow();
    await testForbiddenActions();
  } catch (err) {
    console.error('\n💥 Test suite crashed:', err.message);
    failed++;
  }

  console.log('\n═══════════════════════════════════════════════');
  console.log(`  📊 Results: ${passed} passed, ${failed} failed`);
  console.log('═══════════════════════════════════════════════\n');

  process.exit(failed > 0 ? 1 : 0);
}

runTests();
