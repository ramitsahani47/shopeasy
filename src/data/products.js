export const initialProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "High-quality wireless headphones with active noise cancellation, deep bass, and comfortable ear cushions for long listening sessions.",
    category: "Electronics",
    rating: 4.5,
    reviewCount: 24,
    reviews: [
      { id: 1, name: "Rohan Gupta", rating: 5, comment: "Absolutely love these headphones! Sound quality is top-notch and noise cancellation is brilliant.", date: "2026-07-10" },
      { id: 2, name: "Sneha Patel", rating: 4, comment: "Very comfortable for long calls. Battery life is around 20 hours which is decent.", date: "2026-07-15" }
    ],
    specs: {
      "Battery Life": "Up to 24 hours",
      "Bluetooth Version": "5.2",
      "Noise Cancellation": "Active (ANC)",
      "Warranty": "1 Year"
    },
    stock: 5
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 8999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Advanced smartwatch with real-time heart rate monitoring, blood oxygen tracker, built-in GPS, and premium steel design.",
    category: "Electronics",
    rating: 4.8,
    reviewCount: 42,
    reviews: [
      { id: 1, name: "Amit Sharma", rating: 5, comment: "Exceptional smartwatch. The tracking metrics are highly accurate.", date: "2026-07-18" },
      { id: 2, name: "Priyank Singh", rating: 4.5, comment: "Premium build, looks like a high-end luxury watch. Highly recommended.", date: "2026-07-22" }
    ],
    specs: {
      "Display": "1.4-inch AMOLED",
      "Battery Life": "Up to 7 days",
      "Water Resistance": "5ATM (50 meters)",
      "Sensor Types": "Heart Rate, SpO2, GPS"
    },
    stock: 3
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 4999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    description: "Comfortable, lightweight running shoes designed with responsive foam cushioning and high-grip rubber outsoles for all terrains.",
    category: "Sports",
    rating: 4.3,
    reviewCount: 15,
    reviews: [
      { id: 1, name: "Vikram Kumar", rating: 4, comment: "Great fit and cushioning. Really good for daily runs.", date: "2026-06-28" }
    ],
    specs: {
      "Material": "Mesh & Polyester",
      "Sole Type": "Rubber Traction",
      "Cushioning": "Responsive Foam",
      "Weight": "280 grams"
    },
    stock: 12
  },
  {
    id: 4,
    name: "Coffee Maker",
    price: 3499,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
    description: "Automatic drip coffee maker with an integrated bean grinder, customizable brew strength, and keep-warm thermal carafe.",
    category: "Home",
    rating: 4.2,
    reviewCount: 8,
    reviews: [
      { id: 1, name: "Divya N.", rating: 4, comment: "Super easy to operate. Makes excellent espresso and drip coffee.", date: "2026-07-02" }
    ],
    specs: {
      "Capacity": "1.2 Liters (10 cups)",
      "Power": "1000 Watts",
      "Grinder": "Built-in Stainless Steel",
      "Carafe Type": "Insulated Thermal"
    },
    stock: 2
  },
  {
    id: 5,
    name: "Laptop Backpack",
    price: 1999,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    description: "Durable, water-resistant laptop backpack featuring a TSA-friendly design, USB charging port, and multiple utility pockets.",
    category: "Accessories",
    rating: 4.6,
    reviewCount: 30,
    reviews: [
      { id: 1, name: "Karan Johar", rating: 5, comment: "Tons of space. Perfect for carrying office tech and weekend trips.", date: "2026-07-05" }
    ],
    specs: {
      "Capacity": "35 Liters",
      "Fit size": "Up to 15.6 inch laptop",
      "Material": "Water-resistant Oxford Fabric",
      "Pockets": "9 storage zones"
    },
    stock: 8
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 2499,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    description: "Portable wireless speaker delivering rich, 360-degree audio, heavy bass, and up to 12 hours of uninterrupted play time.",
    category: "Electronics",
    rating: 4.4,
    reviewCount: 19,
    reviews: [
      { id: 1, name: "Sunita Vyas", rating: 5, comment: "Amazing bass output for such a compact speaker. Easily connects.", date: "2026-07-11" }
    ],
    specs: {
      "Output Power": "15 Watts",
      "Battery Capacity": "2600 mAh",
      "Waterproofing": "IPX7 certified",
      "Range": "30 feet"
    },
    stock: 7
  }
];
