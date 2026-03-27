import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/userModel.js';
import Product from './models/productModel.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

// The user provided prices in INR visually (e.g. iPhone at 109,999). 
// Our frontend formatINR hook automatically multiplies DB prices by 83.
// We are dividing the given prices by 83 so they render correctly on the frontend!
const newProducts = [
  {
    name: "iPhone 13 Pro 256GB",
    image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg",
    description: "Powerful A15 Bionic chip with advanced triple camera system and stunning display.",
    brand: "Apple",
    category: "Electronics",
    price: 1325.28, // 109999 / 83
    countInStock: 10,
    rating: 4.8,
    numReviews: 32
  },
  {
    name: "Samsung Galaxy S21",
    image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg",
    description: "High-performance Android smartphone with dynamic AMOLED display.",
    brand: "Samsung",
    category: "Electronics",
    price: 903.60, // 74999 / 83
    countInStock: 15,
    rating: 4.5,
    numReviews: 20
  },
  {
    name: "Sony WH-1000XM4 Headphones",
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
    description: "Industry-leading noise cancelling wireless headphones.",
    brand: "Sony",
    category: "Electronics",
    price: 301.19, // 24999 / 83
    countInStock: 25,
    rating: 4.7,
    numReviews: 45
  },
  {
    name: "Nike Air Max Shoes",
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    description: "Comfortable and stylish running shoes for everyday wear.",
    brand: "Nike",
    category: "Fashion",
    price: 72.27, // 5999 / 83
    countInStock: 30,
    rating: 4.3,
    numReviews: 18
  },
  {
    name: "Casio Analog Watch",
    image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg",
    description: "Elegant analog watch with leather strap and durable design.",
    brand: "Casio",
    category: "Fashion",
    price: 36.13, // 2999 / 83
    countInStock: 50,
    rating: 4.2,
    numReviews: 12
  },
  {
    name: "HP Pavilion Laptop",
    image: "https://images.pexels.com/photos/18105/pexels-photo.jpg",
    description: "Powerful laptop for work and gaming with fast performance.",
    brand: "HP",
    category: "Electronics",
    price: 795.16, // 65999 / 83
    countInStock: 8,
    rating: 4.4,
    numReviews: 27
  },
  {
    name: "Wooden Dining Table",
    image: "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg",
    description: "Premium quality wooden dining table for modern homes.",
    brand: "HomeStyle",
    category: "Home",
    price: 192.75, // 15999 / 83
    countInStock: 5,
    rating: 4.1,
    numReviews: 9
  },
  {
    name: "Mi Smart LED TV 43 inch",
    image: "https://images.pexels.com/photos/276514/pexels-photo-276514.jpeg",
    description: "Full HD Smart TV with Android support and Dolby audio.",
    brand: "Mi",
    category: "Electronics",
    price: 397.57, // 32999 / 83
    countInStock: 12,
    rating: 4.6,
    numReviews: 40
  }
];

const appendData = async () => {
    try {
        const adminUser = await User.findOne({ isAdmin: true });
        
        if (!adminUser) {
            console.error('No admin user found!');
            process.exit(1);
        }

        const productsToInsert = newProducts.map((p) => {
            return { ...p, user: adminUser._id };
        });

        await Product.insertMany(productsToInsert);
        console.log('Successfully appended 8 new products to MongoDB!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

appendData();
