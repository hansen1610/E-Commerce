export interface Product {
  id: string; // Internal mapping ID
  _id?: string; // MongoDB ID
  name: string;
  price: number;
  image: string;
  images?: string[];
  seller?: string;
  sellerId?: any;
  category: string;
  stock: number;
  description?: string;
  specifications?: Record<string, string>;
  variations?: { type: string; options: string[] }[];
  reviews?: { user: string; rating: number; comment: string; date: string }[];
  averageRating?: number;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  sellerId?: string;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Quantum Processor X1",
    price: 899.99,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
    seller: "TechCore Systems",
    category: "Hardware",
    stock: 24,
  },
  {
    id: "p2",
    name: "Neural Nexus VR Headset",
    price: 499.00,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=400&h=400&fit=crop",
    seller: "FutureVision",
    category: "Electronics",
    stock: 15,
  },
  {
    id: "p3",
    name: "AeroGlide Mechanical Keyboard",
    price: 159.50,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop",
    seller: "TypingPros",
    category: "Accessories",
    stock: 42,
  },
  {
    id: "p4",
    name: "Titanium Fusion Smartwatch",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1544117518-33dd0ffb1dc7?w=400&h=400&fit=crop",
    seller: "WearableTech",
    category: "Wearables",
    stock: 8,
  },
  {
    id: "p5",
    name: "OmniFocus ANC Headphones",
    price: 249.00,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    seller: "SonicBound",
    category: "Audio",
    stock: 30,
  },
  {
    id: "p6",
    name: "Lumina Studio Light Pro",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1524333865983-500b5268f745?w=400&h=400&fit=crop",
    seller: "CreativeTools",
    category: "Photography",
    stock: 12,
  },
  {
    id: "p7",
    name: "NanoBlade Ergonomic Mouse",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    seller: "TechCore Systems",
    category: "Accessories",
    stock: 55,
  },
  {
    id: "p8",
    name: "SolarStream Power Bank 50K",
    price: 89.00,
    image: "https://images.unsplash.com/photo-1619441207978-3d326c46e2c9?w=400&h=400&fit=crop",
    seller: "GreenEnergy",
    category: "Electronics",
    stock: 20,
  },
  {
    id: "p9",
    name: "CloudGate Mesh Router v6",
    price: 199.50,
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=400&fit=crop",
    seller: "ConnectivityPro",
    category: "Networking",
    stock: 18,
  },
  {
    id: "p10",
    name: "Infinity Edge Curved Monitor 34\"",
    price: 449.00,
    image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=400&h=400&fit=crop",
    seller: "VisualHub",
    category: "Electronics",
    stock: 5,
  },
  {
    id: "p11",
    name: "DriftKing Gaming Chair",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fce6d?w=400&h=400&fit=crop",
    seller: "ApexGaming",
    category: "Furniture",
    stock: 10,
  },
  {
    id: "p12",
    name: "StealthPack Laptop Bag",
    price: 65.00,
    image: "https://images.unsplash.com/photo-1553062407-98eeb94c6a62?w=400&h=400&fit=crop",
    seller: "UrbanCarry",
    category: "Accessories",
    stock: 35,
  },
];
