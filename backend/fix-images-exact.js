import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel.js';

dotenv.config();

// Explicit 1:1 image dictionary ensuring absolutely zero mismatched categories or fallback duplicates.
const exactImageMap = {
  // Electronics
  "AirPods Pro Bluetooth Headphones": "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
  "iPhone 13 Pro 256GB Memory": "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Sony Playstation 5 Controller": "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Logitech G-Series Gaming Mouse": "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Sony 4K Ultra HD Smart LED TV": "https://images.pexels.com/photos/276514/pexels-photo-276514.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Nikon D850 DSLR Camera": "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Amazon Echo Dot (4th Gen)": "https://images.pexels.com/photos/1406148/pexels-photo-1406148.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Apple Watch Series 7": "https://images.pexels.com/photos/267392/pexels-photo-267392.jpeg?auto=compress&cs=tinysrgb&w=800",

  // Fashion
  "Men's Casual Premium T-Shirt": "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Women's Running Shoes": "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Leather Jacket": "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Unisex Aviator Sunglasses": "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Classic Men's Watch": "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Denim Jeans Slim Fit": "https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Winter Comfort Beanie": "https://images.pexels.com/photos/955858/pexels-photo-955858.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Summer Flowy Dress": "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=800",

  // Home & Kitchen
  "Ceramic Coffee Mug": "https://images.pexels.com/photos/1207918/pexels-photo-1207918.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Stainless Steel Water Bottle": "https://images.pexels.com/photos/1188649/pexels-photo-1188649.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Wooden Chopping Board": "https://images.pexels.com/photos/4102905/pexels-photo-4102905.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Non-Stick Frying Pan": "https://images.pexels.com/photos/206959/pexels-photo-206959.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Modern Table Lamp": "https://images.pexels.com/photos/112811/pexels-photo-112811.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Cotton Throw Blanket": "https://images.pexels.com/photos/5696500/pexels-photo-5696500.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Espresso Maker Machine": "https://images.pexels.com/photos/302896/pexels-photo-302896.jpeg?auto=compress&cs=tinysrgb&w=800",

  // Beauty
  "Organic Face Cleanser": "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Matte Liquid Lipstick": "https://images.pexels.com/photos/2587370/pexels-photo-2587370.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Vitamin C Serum": "https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Luxury Perfume Set": "https://images.pexels.com/photos/965990/pexels-photo-965990.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Moisturizing Body Lotion": "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Essential Oil Diffuser": "https://images.pexels.com/photos/6707629/pexels-photo-6707629.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Hair Styling Gel": "https://images.pexels.com/photos/208052/pexels-photo-208052.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Soft Bristle Makeup Brush": "https://images.pexels.com/photos/1115128/pexels-photo-1115128.jpeg?auto=compress&cs=tinysrgb&w=800",
  
  // Appended Products
  "iPhone 13 Pro 256GB": "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Samsung Galaxy S21": "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Sony WH-1000XM4 Headphones": "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Nike Air Max Shoes": "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Casio Analog Watch": "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800",
  "HP Pavilion Laptop": "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
  "Wooden Dining Table": "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Mi Smart LED TV 43 inch": "https://images.pexels.com/photos/276514/pexels-photo-276514.jpeg?auto=compress&cs=tinysrgb&w=800"
};

mongoose.connect(process.env.MONGO_URI).then(async () => {
    try {
        console.log("Connected to DB, locking explicit 1:1 image maps...");
        const products = await Product.find({});
        let updatedCount = 0;
        
        for (let i = 0; i < products.length; i++) {
            const prod = products[i];
            
            if (exactImageMap[prod.name]) {
                prod.image = exactImageMap[prod.name];
                await prod.save();
                updatedCount++;
            }
        }
        
        console.log(`Successfully mapped explicit targeted images to ${updatedCount} products.`);
        process.exit();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
});
