// Extended product details for product pages
export const productDetails = {
  1: {
    description: `Experience timeless elegance with our Classic Fit Oxford Shirt. Crafted from premium 100% cotton fabric, this versatile shirt offers exceptional comfort and durability for everyday wear.

The classic fit provides a relaxed silhouette that's perfect for both casual and semi-formal occasions. Features include a button-down collar, single chest pocket, and adjustable button cuffs.`,
    specifications: {
      Material: "100% Premium Cotton",
      Fit: "Classic Fit",
      Collar: "Button-Down",
      Cuffs: "Adjustable Button Cuffs",
      Care: "Machine Washable",
      Origin: "Imported",
    },
    features: [
      "Premium 100% cotton fabric",
      "Breathable and comfortable",
      "Classic button-down collar",
      "Single chest pocket",
      "Adjustable button cuffs",
      "Machine washable",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Light Blue", hex: "#ADD8E6" },
      { name: "Pink", hex: "#FFB6C1" },
    ],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800",
      "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=800",
    ],
    stock: 45,
    sku: "CLO-MEN-001",
  },
  2: {
    description: `Our Slim Fit Chino Pants are the perfect blend of style and comfort. Made from a premium cotton-blend fabric with just the right amount of stretch, these pants move with you throughout your day.

The modern slim fit creates a sharp, contemporary silhouette that pairs perfectly with everything from casual tees to dress shirts.`,
    specifications: {
      Material: "98% Cotton, 2% Elastane",
      Fit: "Slim Fit",
      Rise: "Mid Rise",
      Closure: "Zip Fly with Button",
      Pockets: "4 Pockets",
      Care: "Machine Washable",
    },
    features: [
      "Comfortable stretch fabric",
      "Modern slim fit",
      "Mid-rise waist",
      "4-pocket design",
      "Versatile styling options",
      "Wrinkle-resistant",
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: [
      { name: "Khaki", hex: "#C3B091" },
      { name: "Navy", hex: "#000080" },
      { name: "Grey", hex: "#808080" },
    ],
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
    ],
    stock: 32,
    sku: "CLO-MEN-002",
  },
  // Default details for products without specific details
  default: {
    description: `This premium quality product is carefully selected to meet our high standards. Each item undergoes rigorous quality checks to ensure customer satisfaction.

Perfect for everyday use, this product combines functionality with style to deliver exceptional value.`,
    specifications: {
      Material: "Premium Quality",
      Care: "Follow Label Instructions",
      Origin: "Imported",
    },
    features: [
      "High-quality materials",
      "Durable construction",
      "Stylish design",
      "Great value",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Default", hex: "#333333" },
    ],
    images: [],
    stock: 25,
    sku: "PRD-000",
  },
};

// Sample reviews data
export const productReviews = {
  1: [
    {
      id: 1,
      userName: "John D.",
      rating: 5,
      date: "2024-12-10",
      title: "Perfect fit and quality!",
      comment: "This shirt exceeded my expectations. The fabric is soft yet durable, and the fit is exactly as described. I've already ordered two more in different colors!",
      helpful: 24,
      verified: true,
    },
    {
      id: 2,
      userName: "Michael S.",
      rating: 4,
      date: "2024-12-05",
      title: "Great everyday shirt",
      comment: "Very comfortable and looks professional. Took off one star because the sleeves were slightly longer than expected, but overall a great purchase.",
      helpful: 18,
      verified: true,
    },
    {
      id: 3,
      userName: "David R.",
      rating: 5,
      date: "2024-11-28",
      title: "Best oxford shirt I own",
      comment: "The quality is outstanding for the price. Washes well and doesn't wrinkle easily. Highly recommend!",
      helpful: 15,
      verified: true,
    },
    {
      id: 4,
      userName: "Chris M.",
      rating: 4,
      date: "2024-11-20",
      title: "Good quality, runs slightly large",
      comment: "Nice shirt with good stitching. I'd recommend sizing down if you're between sizes.",
      helpful: 12,
      verified: false,
    },
  ],
  default: [
    {
      id: 1,
      userName: "Customer",
      rating: 5,
      date: "2024-12-01",
      title: "Great product!",
      comment: "Very satisfied with this purchase. Good quality and fast shipping.",
      helpful: 10,
      verified: true,
    },
    {
      id: 2,
      userName: "Shopper",
      rating: 4,
      date: "2024-11-15",
      title: "Good value",
      comment: "Nice product for the price. Would recommend.",
      helpful: 5,
      verified: true,
    },
  ],
};

// Helper function to get product details
export const getProductDetails = (productId) => {
  return productDetails[productId] || productDetails.default;
};

// Helper function to get product reviews
export const getProductReviews = (productId) => {
  return productReviews[productId] || productReviews.default;
};

// Category mapping for breadcrumbs
export const categoryNames = {
  clothing: "Clothing",
  "fancy-items": "Fancy Items",
  stationery: "Stationery",
  machinery: "Machinery & Equipment",
};

export const subcategoryNames = {
  mens: "Men's Clothing",
  womens: "Women's Clothing",
  kids: "Kids' Clothing",
  jewelry: "Jewelry",
  accessories: "Accessories",
  decorative: "Decorative Items",
  office: "Office Supplies",
  writing: "Writing Materials",
  art: "Art Supplies",
  "power-tools": "Power Tools",
  "hand-tools": "Hand Tools",
  industrial: "Industrial Equipment",
};
