import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel.js';

dotenv.config();

const pexelsImages = [
    "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800", // camera
    "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800", // headphones
    "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800", // phone
    "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800", // shoes
    "https://images.pexels.com/photos/276514/pexels-photo-276514.jpeg?auto=compress&cs=tinysrgb&w=800", // furniture
    "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg?auto=compress&cs=tinysrgb&w=800", // headphones again
    "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800", // watch
    "https://images.pexels.com/photos/179909/pexels-photo-179909.jpeg?auto=compress&cs=tinysrgb&w=800", // clothes
    "https://images.pexels.com/photos/255502/pexels-photo-255502.jpeg?auto=compress&cs=tinysrgb&w=800", // shoes
    "https://images.pexels.com/photos/821651/pexels-photo-821651.jpeg?auto=compress&cs=tinysrgb&w=800", // camera 2
    "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800", // bags
    "https://images.pexels.com/photos/4158/apple-iphone-smartphone-desk.jpg?auto=compress&cs=tinysrgb&w=800" // iphone desk
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
    try {
        console.log("Connected to DB, analyzing product imagery...");
        const products = await Product.find({});
        let updatedCount = 0;
        
        for (let i = 0; i < products.length; i++) {
            const prod = products[i];
            
            // Unsplash CDN links are generating 403s on external hotlinking constraints recently.
            // Pexels domains are entirely open and resolve beautifully.
            if (prod.image.includes('unsplash.com')) {
                prod.image = pexelsImages[i % pexelsImages.length];
                await prod.save();
                updatedCount++;
            }
        }
        
        console.log(`Images updated successfully! Swapped ${updatedCount} deprecated image URLs.`);
        process.exit();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
});
