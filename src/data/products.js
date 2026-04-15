const products = [
  {
    id: 1,
    name: "HP Pavilion Laptop",
    price: 52000,
    oldPrice: 60000,
    category: "electronics",
    rating: 4.5,
    stock: 10,
    description: "Powerful laptop for work and gaming with high performance.",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 2,
    name: "Stylish Men's Shirt",
    price: 999,
    oldPrice: 1499,
    category: "clothing",
    rating: 4.2,
    stock: 25,
    description: "Comfortable and trendy shirt perfect for casual wear.",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 3,
    name: "Women's Party Dress",
    price: 1999,
    oldPrice: 2999,
    category: "clothing",
    rating: 4.6,
    stock: 15,
    description: "Elegant dress for parties and special occasions.",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 4,
    name: "Wooden Sofa Set",
    price: 15999,
    oldPrice: 20000,
    category: "furniture",
    rating: 4.4,
    stock: 5,
    description: "Premium wooden sofa with modern design.",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 5,
    name: "Modern Double Bed",
    price: 18999,
    oldPrice: 25000,
    category: "furniture",
    rating: 4.7,
    stock: 3,
    description: "Comfortable and stylish bed for your bedroom.",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 6,
    name: "Smartphone",
    price: 24999,
    oldPrice: 30000,
    category: "electronics",
    rating: 4.3,
    stock: 20,
    description: "Latest smartphone with high performance and great camera.",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 7,
    name: "Wireless Headphones",
    price: 2999,
    oldPrice: 4000,
    category: "electronics",
    rating: 4.1,
    stock: 30,
    description: "Noise-cancelling headphones with deep bass.",
    images: [
      "https://images.unsplash.com/photo-1518443895914-6b2d7d5a5e6e?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1518443895914-6b2d7d5a5e6e?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 8,
    name: "Luxury Wrist Watch",
    price: 3999,
    oldPrice: 5500,
    category: "accessories",
    rating: 4.5,
    stock: 12,
    description: "Stylish watch with premium finish.",
    images: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 9,
    name: "Gaming Keyboard",
    price: 2499,
    oldPrice: 3500,
    category: "electronics",
    rating: 4.3,
    stock: 18,
    description: "RGB backlit mechanical keyboard for gaming.",
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 10,
    name: "Running Shoes",
    price: 2999,
    oldPrice: 4500,
    category: "clothing",
    rating: 4.4,
    stock: 22,
    description: "Comfortable sports shoes for daily running.",
    images: [
      "https://images.unsplash.com/photo-1528701800489-20be3c3fcb06?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1528701800489-20be3c3fcb06?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 11,
    name: "Office Chair",
    price: 7499,
    oldPrice: 10000,
    category: "furniture",
    rating: 4.5,
    stock: 8,
    description: "Ergonomic office chair with lumbar support.",
    images: [
      "https://images.unsplash.com/photo-1582582429416-4f2b1c9d2c7d?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1582582429416-4f2b1c9d2c7d?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 12,
    name: "Bluetooth Speaker",
    price: 1999,
    oldPrice: 3000,
    category: "electronics",
    rating: 4.2,
    stock: 25,
    description: "Portable speaker with powerful sound.",
    images: [
      "https://images.unsplash.com/photo-1585386959984-a415522316b9?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1585386959984-a415522316b9?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 13,
    name: "Men's Jeans",
    price: 1499,
    oldPrice: 2200,
    category: "clothing",
    rating: 4.3,
    stock: 30,
    description: "Slim fit jeans with stretchable fabric.",
    images: [
      "https://images.unsplash.com/photo-1583001739603-6f7f2a2e0e6e?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1583001739603-6f7f2a2e0e6e?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 14,
    name: "Dining Table Set",
    price: 12999,
    oldPrice: 18000,
    category: "furniture",
    rating: 4.6,
    stock: 4,
    description: "Modern wooden dining table with 4 chairs.",
    images: [
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 15,
    name: "Smart Watch",
    price: 4999,
    oldPrice: 7000,
    category: "accessories",
    rating: 4.4,
    stock: 14,
    description: "Fitness smartwatch with heart rate monitor.",
    images: [
      "https://images.unsplash.com/photo-1516570161787-2fd917215a3d?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1516570161787-2fd917215a3d?auto=format&fit=crop&w=800&q=80"
  },

  {
    id: 16,
    name: "Backpack",
    price: 1299,
    oldPrice: 2000,
    category: "accessories",
    rating: 4.2,
    stock: 40,
    description: "Water-resistant backpack for travel and college.",
    images: [
      "https://images.unsplash.com/photo-1514474959185-1472d4a3b4b0?auto=format&fit=crop&w=800&q=80"
    ],
    image: "https://images.unsplash.com/photo-1514474959185-1472d4a3b4b0?auto=format&fit=crop&w=800&q=80"
  }
  
];

export default products;