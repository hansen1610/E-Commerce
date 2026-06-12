async function runVerification() {
  console.log('--- STRICT E2E MARKETPLACE VERIFICATION ---');
  try {
    // 1. Login
    console.log('[1/4] Authenticating as Premium Merchant...');
    const loginRes = await fetch('http://127.0.0.1:5000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'seller@example.com', password: 'password123' })
    });
    const loginData = await loginRes.json();
    if (!loginData.success && loginData.status !== 'success') throw new Error('Login failed: ' + JSON.stringify(loginData));
    const token = loginData.token;
    console.log('✅ Authenticated successfully.');

    // 2. Create Product
    console.log('[2/4] Instantiating new product via Seller API...');
    const createRes = await fetch('http://127.0.0.1:5000/products', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify({
        name: 'Super Nova Controller v2',
        category: 'Modules',
        price: 450,
        stock: 15,
        description: 'High-speed modular controller for industrial systems.',
        images: ['https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop']
      })
    });
    const createData = await createRes.json();
    if (!createData.success) throw new Error('Create product failed');
    const newProduct = createData.data;
    console.log(`✅ Product created with ID: ${newProduct._id}`);

    // 3. Verify on Homepage (Public GET)
    console.log('[3/4] Verifying global discovery availability...');
    const productsRes = await fetch('http://127.0.0.1:5000/products');
    const productsData = await productsRes.json();
    const products = productsData.data.products;
    const found = products.find(p => p._id === newProduct._id);
    
    if (found) {
      console.log('✅ Product successfully synchronized to public discovery hub.');
    } else {
      throw new Error('Product not found in public listing.');
    }

    // 4. Verify Detail API (Public GET by ID)
    console.log('[4/4] Validating detail specification endpoint...');
    const detailRes = await fetch(`http://127.0.0.1:5000/products/${newProduct._id}`);
    const detailData = await detailRes.json();
    
    if (detailData.data.name === 'Super Nova Controller v2') {
      console.log('✅ Product detail specifications verified.');
    } else {
      throw new Error('Product details mismatch.');
    }

    console.log('\n🏆 ALL MICRO-TESTS PASSED. SELLER SYSTEM IS PRODUCTION-READY.');

  } catch (error) {
    console.error('❌ Verification Failed:', error.message);
    process.exit(1);
  }
}

runVerification();

