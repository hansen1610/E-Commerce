const mongoose = require("mongoose");
const User = require("../models/User");
const Product = require("../models/Product");

const MONGODB_URI = "mongodb://127.0.0.1:27017/marketplace";

const sellersData = [
  { name: "Tech Haven", email: "seller1@mail.com", password: "password123", role: "seller" },
  { name: "Style & Living", email: "seller2@mail.com", password: "password123", role: "seller" },
  { name: "Gizmo Central", email: "seller3@mail.com", password: "password123", role: "seller" }
];

const productTemplates = [
  // Seller 1: Tech Haven (Electronics / Accessories)
  { 
    name: "Quantum Processor X1", cat: "Electronics", price: 899, 
    imgs: ["1591799264318-7e6ef8ddb7ea", "1518770660431-d8ad84a67440", "1550751827-4bd374c3f58b"],
    specs: { Brand: "QuantumTech", Model: "X1-Core", Warranty: "2 Years", Origin: "Germany" },
    vars: [{ type: "Model", options: ["Standard", "Overclocked"] }]
  },
  { 
    name: "Neural Nexus VR", cat: "Electronics", price: 499, 
    imgs: ["1622979135225-d2ba269cf1ac", "1478416235378-527b7675f03a", "1592477967533-efc673471df5"],
    specs: { Resolution: "8K Per Eye", Refresh: "120Hz", Connectivity: "Wireless" },
    vars: [{ type: "Storage", options: ["128GB", "256GB", "512GB"] }]
  },
  { 
    name: "AeroGlide Keyboard", cat: "Accessories", price: 159, 
    imgs: ["1511467687858-23d96c32e4ae", "1595043539252-789134c3516b", "1541175073001-ba2aec9df796"],
    specs: { Switches: "Optical Blue", Layout: "65%", RGB: "Per-key Custom" },
    vars: [{ type: "Color", options: ["Space Gray", "Obsidian Black"] }]
  },
  { 
    name: "Titanium Fusion Watch", cat: "Accessories", price: 299, 
    imgs: ["1544117518-33dd0ffb1dc7", "1523275335684-37898b6baf30", "1508685096489-723f01f97654"],
    specs: { Glass: "Sapphire Crystal", Case: "Aerospace Titanium", Battery: "14 Days" },
    vars: [{ type: "Strap", options: ["Sport Loop", "Leather Band", "Milanese Loop"] }]
  },
  { 
    name: "OmniFocus ANC", cat: "Electronics", price: 249, 
    imgs: ["1505740420928-5e560c06d30e", "1546435770-a3e4265539a1", "1484704849700-e132a1eb7110"],
    specs: { NoiseCanceling: "40dB Hybrid", Driver: "40mm Beryllium", Playback: "50h" },
    vars: [{ type: "Color", options: ["Matte Black", "Cloud White"] }]
  },
  { 
    name: "Lumina Studio Light", cat: "Home", price: 129, 
    imgs: ["1524333865983-500b5268f745", "1493121588621-1f4d969cb395", "1507679022944-874313f892c9"],
    specs: { ColorTemp: "2500K-9000K", CRI: "95+", Control: "Mobile App" },
    vars: [{ type: "Plug", options: ["US", "EU", "UK"] }]
  },
  { 
    name: "NanoBlade Mouse", cat: "Accessories", price: 79, 
    imgs: ["1527864550417-7fd91fc51a46", "1615663248861-1212a5704d5a", "1605773527661-3d987e918c07"],
    specs: { Sensor: "Nano3.0 Optical", Weight: "58g", Polling: "8000Hz" },
    vars: [{ type: "Finish", options: ["Matte", "Glossy"] }]
  },
  { 
    name: "SolarStream Power", cat: "Electronics", price: 89, 
    imgs: ["1619441207978-3d326c46e2c9", "1515940173232-a6027341355c", "1564410267841-91548242e239"],
    specs: { Capacity: "20,000mAh", Charging: "65W PD", Port: "USB-C x 2" },
    vars: [{ type: "Solar", options: ["Integrated", "External Panel"] }]
  },
  { 
    name: "CloudGate Router", cat: "Electronics", price: 199, 
    imgs: ["1544197150-b99a580bb7a8", "1630133323000-8f1a9bad036b", "1588508065141-830129b1f486"],
    specs: { Standard: "WiFi 6E", Coverage: "3000 sq ft", Nodes: "Mesh Support" },
    vars: [{ type: "Pack", options: ["Single", "2-Pack", "3-Pack"] }]
  },
  { 
    name: "Infinity Curved Monitor", cat: "Electronics", price: 449, 
    imgs: ["1527443154391-507e9dc6c5cc", "1547119952-bc31f832dbfa", "1551645101-52a5f0941144"],
    specs: { Panel: "Ultrawide IPS", Curvature: "1500R", Resolution: "3440x1440" },
    vars: [{ type: "Size", options: ["34 Inch", "38 Inch"] }]
  },

  // Seller 2: Style & Living (Home / Fashion)
  { 
    name: "Velvet Lounge Sofa", cat: "Home", price: 1200, 
    imgs: ["1555041469-a2fe4da9da29", "1493663252035-3dd331c9c22e", "1484154218962-a197022b5858"],
    specs: { Material: "Premium Velvet", Legs: "Golden Brass", Seating: "3 Person" },
    vars: [{ type: "Color", options: ["Emerald Green", "Royal Blue", "Silver Gray"] }]
  },
  { 
    name: "Midnight Leather Jacket", cat: "Fashion", price: 350, 
    imgs: ["1551028719-0c1bb623f990", "1521225091419-84249b362078", "1551488831-00ddcb6c6ec1"],
    specs: { Type: "Full Grain Leather", Lining: "Silk", Hardware: "YKK Gunmetal" },
    vars: [{ type: "Size", options: ["S", "M", "L", "XL"] }]
  },
  { 
    name: "Ceramic Minimalist Vase", cat: "Home", price: 45, 
    imgs: ["1581783342308-f78db7c80053", "1603411425624-b1484a0d8f37", "1611486212338-594529c1ad4a"],
    specs: { Finish: "Matte Grain", Origin: "Japan", Style: "Wabi-Sabi" },
    vars: [{ type: "Design", options: ["Round", "Ovoid", "Cylinder"] }]
  },
  { 
    name: "Urban Trekker Backpack", cat: "Fashion", price: 125, 
    imgs: ["1553062407-98eeb94c6a62", "1554223351-be44ca44ef94", "1547949003-979261156ce0"],
    specs: { Waterproof: "IPX4", Laptop: "16-inch", Capacity: "25L" },
    vars: [{ type: "Color", options: ["Carbon", "Navy", "Olive"] }]
  },
  { 
    name: "Oakwood Dining Table", cat: "Home", price: 850, 
    imgs: ["1533090161767-e6ffed986c88", "1493934558515-0560ed50a960", "1577140917170-28075932738d"],
    specs: { Wood: "American White Oak", Finish: "Natural Oil", Seats: "6-8" },
    vars: [{ type: "Length", options: ["180cm", "210cm", "240cm"] }]
  },
  { 
    name: "Cashmere Winter Scarf", cat: "Fashion", price: 85, 
    imgs: ["1520903073618-b328a8d11d9f", "1506794778202-cad84cf45f1d", "1475180098004-ca77a66bd27d"],
    specs: { Material: "100% Cashmere", Pattern: "Solid Color", Length: "180cm" },
    vars: [{ type: "Color", options: ["Camel", "Charcoal", "Burgundy"] }]
  },
  { 
    name: "Artisan Coffee Maker", cat: "Home", price: 210, 
    imgs: ["1517686469429-8bee8851c22d", "1495474472287-4d71bcdd2085", "1541173155231-15a9ad58ea2c"],
    specs: { Type: "Cold Brew / Drip", Filter: "Metal Mesh", Capacity: "1L" },
    vars: [{ type: "Accent", options: ["Wood", "Copper", "Black"] }]
  },
  { 
    name: "Signature Aviator Sunglasses", cat: "Accessories", price: 140, 
    imgs: ["1511499767150-a48a237f0083", "1473496169904-e390299f020a", "1515276483863-958550785b9b"],
    specs: { Lens: "Polarized UV400", Frame: "Monel Metal", Fit: "Classic Large" },
    vars: [{ type: "Lens Color", options: ["Dark Gray", "Brown", "Gold Mirror"] }]
  },
  { 
    name: "Geometric Bookcase", cat: "Home", price: 320, 
    imgs: ["1594620113681-700ac7f3693e", "1598522330752-921c3374944d", "1544415822-04e38e1217e6"],
    specs: { Material: "Engineered Bamboo", Style: "Modernist", Layers: "5 Tier" },
    vars: [{ type: "Width", options: ["80cm", "120cm"] }]
  },
  { 
    name: "Classic Chronograph", cat: "Fashion", price: 450, 
    imgs: ["1523275335684-37898b6baf30", "1524805444758-0891136b7a2d", "1522312346317-a124029378ad"],
    specs: { Movement: "Japanese Quartz", WaterRes: "50m", Crystal: "Minerals" },
    vars: [{ type: "Dial Color", options: ["Navy Blue", "Pure White", "Jet Black"] }]
  },

  // Seller 3: Gizmo Central (Mix / Tech)
  { 
    name: "HyperX Streaming Mic", cat: "Electronics", price: 160, 
    imgs: ["1590602845663-e39ba4fa4093", "1583394234028-0d0a8a838503", "1475483768296-6163e08876a1"],
    specs: { Pattern: "Cardioid", Bitrate: "24-bit", Interface: "USB-C" },
    vars: [{ type: "Mount", options: ["Desktop Stand", "Boom Arm Bundle"] }]
  },
  { 
    name: "Carbon Fiber Wallet", cat: "Accessories", price: 65, 
    imgs: ["1627844645224-2c13e488d575", "1618331813072-0a117b34f828", "1603504364239-2ce1b369ec86"],
    specs: { Material: "3K Carbon Fiber", RFID: "Blocking Layer", Clips: "Money Clip + Strap" },
    vars: [{ type: "Weave", options: ["Plain", "Twill", "Forged"] }]
  },
  { 
    name: "Smart Aroma Diffuser", cat: "Home", price: 55, 
    imgs: ["1585350849222-ef81fe6b89fb", "1602922153545-2e11ac12aef4", "1519669556878-58bcacaed123"],
    specs: { Capacity: "500ml", Smart: "Alexa Support", LED: "16M Colors" },
    vars: [{ type: "Finish", options: ["Light Wood", "Dark Oak"] }]
  },
  { 
    name: "ProGrip Yoga Mat", cat: "Accessories", price: 40, 
    imgs: ["1506126613408-da69994c961e", "1599447421416-3414500d18a5", "1518611012817-6992fb615ee7"],
    specs: { Density: "6mm TPE", Grip: "Anti-slip Dual Side", Weight: "1.2kg" },
    vars: [{ type: "Pattern", options: ["Abstract Blue", "Mandala Zen"] }]
  },
  { 
    name: "ErgoLift Office Chair", cat: "Home", price: 280, 
    imgs: ["1505843490538-5133c6c7d0e1", "1580480055273-010530737402", "1598550476439-6847785fce6d"],
    specs: { Mesh: "Breathable Elasto", Base: "Steel Alloy", Tilt: "90-135 deg" },
    vars: [{ type: "Lumbar", options: ["Standard", "Adjustable Pro"] }]
  },
  { 
    name: "Tactical Pocket Knife", cat: "Accessories", price: 95, 
    imgs: ["1512418490979-92798ec6f296", "1512417772648-43d96c72e296", "1590494056254-8c88f4e242dc"],
    specs: { Steel: "CPM S30V", Handle: "G10 Textured", Locking: "Axis Lock" },
    vars: [{ type: "Blade", options: ["Serrated", "Straight Edge"] }]
  },
  { 
    name: "Polarized Ski Goggles", cat: "Accessories", price: 110, 
    imgs: ["1551698618-1dfe5c8fbba8", "1605548230624-7d282c97011a", "1520639889364-e50720459c57"],
    specs: { Lens: "REVO Mirror", AntiFog: "Double Layer", Strap: "Dual Adjust" },
    vars: [{ type: "Lens", options: ["Chrome", "Rose Tint"] }]
  },
  { 
    name: "Quantum Soundbar Pro", cat: "Electronics", price: 320, 
    imgs: ["1546440283-bc2a6efdc232", "1558422513-39d54e13589c", "1545331509-18119864295e"],
    specs: { Audio: "Dolby Atmos", Power: "300W Peak", Bass: "External Sub" },
    vars: [{ type: "Color", options: ["Stealth Gray", "Phantom Black"] }]
  },
  { 
    name: "Bamboo Desk Organizer", cat: "Home", price: 35, 
    imgs: ["1585934526569-8084a44f4949", "1516083838382-3d5f4705bd2f", "1516321491857-18885182ff5f"],
    specs: { Material: "Sustainable Bamboo", Compartments: "8", Finish: "Eco-Oil" },
    vars: [{ type: "Size", options: ["S", "M", "L"] }]
  },
  { 
    name: "Elite Fitness Tracker", cat: "Electronics", price: 130, 
    imgs: ["1575311373937-040b8e1fd5b0", "1551817958-c11dc479b188", "1510017803434-a899398421b3"],
    specs: { Sensor: "BioTracker PPG", GPS: "Integrated", Display: "AMOLED Layer" },
    vars: [{ type: "Band", options: ["Silicon", "Nylon Mesh"] }]
  }
];

const comments = [
  "Absolutely worth the price! The quality is exceeding expectations.",
  "Super fast shipping and great customer service. Highly recommend.",
  "Nice finish and feels premium. A bit smaller than expected.",
  "Great functionality and easy to set up. Used it for a week now.",
  "Perfect addition to my collection. Will buy from this seller again."
];

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to DB...");

    // Clear previous data
    await Product.deleteMany({});
    await User.deleteMany({ email: { $in: sellersData.map(s => s.email) } });
    console.log("Cleared old mock data.");

    // Create 3 Sellers
    const sellers = await User.create(sellersData);
    console.log(`Created ${sellers.length} sellers.`);

    // Create 30 Products (10 per seller)
    const productsToInsert = [];
    for (let i = 0; i < 30; i++) {
        const sellerIndex = Math.floor(i / 10);
        const template = productTemplates[i];
        
        // Generate random reviews
        const reviewCount = Math.floor(Math.random() * 5) + 3;
        const productReviews = [];
        for (let r = 0; r < reviewCount; r++) {
            productReviews.push({
                user: ["Alex", "Jordan", "Skyler", "Casey", "Riley"][Math.floor(Math.random() * 5)],
                rating: Math.floor(Math.random() * 2) + 4, // 4 or 5 stars
                comment: comments[Math.floor(Math.random() * comments.length)],
                date: new Date(Date.now() - Math.floor(Math.random() * 1000000000))
            });
        }

        productsToInsert.push({
            name: template.name,
            category: template.cat,
            price: template.price,
            stock: Math.floor(Math.random() * 50) + 10,
            description: `Experience the future of ${template.cat} with the all-new ${template.name}. \n\nFeatures:\n- Precision engineered for durability\n- High-performance materials\n- Modern minimalist aesthetic\n- 24/7 reliability guarantee`,
            images: template.imgs.map(id => `https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`),
            specifications: template.specs,
            variations: template.vars,
            reviews: productReviews,
            sellerId: sellers[sellerIndex]._id
        });
    }

    const insertedProducts = await Product.create(productsToInsert);
    console.log(`Successfully created ${insertedProducts.length} high-fidelity products.`);

    console.log("SEEDING COMPLETE. The Shopee-level marketplace backend is now live.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedData();
