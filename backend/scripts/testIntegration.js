async function runTests() {
  console.log('--- Multi-Seller Marketplace Assessment ---');
  
  try {
    // 1. Verify Global Database Sync (Buyer View)
    console.log('[1/4] Checking global product availability...');
    const productsRes = await fetch('http://127.0.0.1:5000/products?limit=50');
    const productsData = await productsRes.json();
    const products = productsData.data.products;
    
    if (products.length !== 30) throw new Error(`Global store found ${products.length} products instead of 30!`);
    console.log(`✅ Buyer sees all ${products.length} products across all vendors.`);

    // 2. Auth as Seller 1
    console.log('[2/4] Authenticating as Seller 1 (Tech Haven)...');
    const loginRes = await fetch('http://127.0.0.1:5000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'seller1@mail.com', password: 'password123' })
    });
    const { token, data: loginData } = await loginRes.json();
    console.log(`✅ Seller 1 Auth: Role is strictly '${loginData.user.role}'`);

    // 3. Verify Seller Dashboard Isolation
    console.log('[3/4] Validating private dashboard inventory isolation...');
    const sellerRes = await fetch('http://127.0.0.1:5000/products/seller/me', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` }
    });
    
    const sellerData = await sellerRes.json();
    const isolatedProducts = sellerData.data;

    if (isolatedProducts.length !== 10) throw new Error(`Seller 1 dashboard returned ${isolatedProducts.length} items instead of 10!`);
    console.log(`✅ Seller 1 exclusively sees only their ${isolatedProducts.length} products.`);

    // 4. Verify Identity Mapping
    console.log('[4/4] Verifying identity mapping accuracy...');
    const isIsolated = isolatedProducts.every(p => {
      const sellerId = typeof p.sellerId === 'object' ? p.sellerId._id : p.sellerId;
      return sellerId.toString() === loginData.user._id.toString();
    });
    if (!isIsolated) throw new Error('CROSSTALK DETECTED: Seller 1 perceives items from other vendors!');
    console.log('✅ 100% strict identity segregation confirmed.');

    console.log('\n🏆 ALL INTEGRATION TESTS PASSED.');

  } catch (error) {
    console.error('❌ Integration Failed:', error.message);
    if (error.cause) console.error('   Cause:', error.cause.message || error.cause);
    console.error('   Stack:', error.stack);
    process.exit(1);
  }
}

runTests();
