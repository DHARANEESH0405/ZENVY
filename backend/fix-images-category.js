import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel.js';

dotenv.config();

// Hand-picked contextual Pexels imagery by exact product domain mappings
const categorizedImages = {
    'Electronics': [
        "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800", // Phone
        "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800", // Headphones
        "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800", // Camera
        "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800", // Controller
        "https://images.pexels.com/photos/267392/pexels-photo-267392.jpeg?auto=compress&cs=tinysrgb&w=800", // Smartwatch
        "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800", // Laptop
        "https://images.pexels.com/photos/276514/pexels-photo-276514.jpeg?auto=compress&cs=tinysrgb&w=800" // TV
    ],
    'Fashion': [
        "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800", // Clothes/Shirts
        "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800", // Shoes
        "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800", // Jacket
        "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800", // Sunglasses
        "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800", // Watch
        "https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=800", // Jeans
        "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=800"  // Dress
    ],
    'Home': [
        "https://images.pexels.com/photos/1207918/pexels-photo-1207918.jpeg?auto=compress&cs=tinysrgb&w=800", // Mug/Coffee
        "https://images.pexels.com/photos/112811/pexels-photo-112811.jpeg?auto=compress&cs=tinysrgb&w=800", // Lamp
        "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=800", // Table/Kitchen
        "https://images.pexels.com/photos/1687141/pexels-photo-1687141.jpeg?auto=compress&cs=tinysrgb&w=800"  // Blanket/Home
    ],
    'Beauty': [
        "https://images.pexels.com/photos/2587370/pexels-photo-2587370.jpeg?auto=compress&cs=tinysrgb&w=800", // Perfume
        "https://images.pexels.com/photos/1115128/pexels-photo-1115128.jpeg?auto=compress&cs=tinysrgb&w=800", // Brushes
        "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800", // Lotion
        "https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800"  // General Beauty 
    ]
};

mongoose.connect(process.env.MONGO_URI).then(async () => {
    try {
        console.log("Connected to DB, analyzing contextual product categories...");
        const products = await Product.find({});
        let updatedCount = 0;
        
        for (let i = 0; i < products.length; i++) {
            const prod = products[i];
            
            // Re-assign accurate Pexels images natively based on explicit Schema category definitions
            let cat = prod.category;
            if (cat === 'Home & Kitchen') cat = 'Home'; // Fallback to identical structural dictionary block
            
            if (categorizedImages[cat] && categorizedImages[cat].length > 0) {
                // Attempt to assign smartly based on product name heuristics where possible, else fallback to random modulus
                const name = prod.name.toLowerCase();
                let assigned = false;
                
                if (cat === 'Electronics') {
                    if (name.includes('headphone') || name.includes('airpods')) { prod.image = categorizedImages['Electronics'][1]; assigned = true; }
                    else if (name.includes('phone')) { prod.image = categorizedImages['Electronics'][0]; assigned = true; }
                    else if (name.includes('camera') || name.includes('dslr')) { prod.image = categorizedImages['Electronics'][2]; assigned = true; }
                    else if (name.includes('playstation') || name.includes('mouse') || name.includes('controller')) { prod.image = categorizedImages['Electronics'][3]; assigned = true; }
                    else if (name.includes('watch')) { prod.image = categorizedImages['Electronics'][4]; assigned = true; }
                    else if (name.includes('tv')) { prod.image = categorizedImages['Electronics'][6]; assigned = true; }
                } else if (cat === 'Fashion') {
                    if (name.includes('shirt')) { prod.image = categorizedImages['Fashion'][0]; assigned = true; }
                    else if (name.includes('shoe')) { prod.image = categorizedImages['Fashion'][1]; assigned = true; }
                    else if (name.includes('jacket')) { prod.image = categorizedImages['Fashion'][2]; assigned = true; }
                    else if (name.includes('sunglasses')) { prod.image = categorizedImages['Fashion'][3]; assigned = true; }
                    else if (name.includes('jeans')) { prod.image = categorizedImages['Fashion'][5]; assigned = true; }
                    else if (name.includes('dress')) { prod.image = categorizedImages['Fashion'][6]; assigned = true; }
                } else if (cat === 'Beauty') {
                    if (name.includes('perfume')) { prod.image = categorizedImages['Beauty'][0]; assigned = true; }
                    else if (name.includes('brush')) { prod.image = categorizedImages['Beauty'][1]; assigned = true; }
                    else if (name.includes('lotion') || name.includes('serum') || name.includes('cleanser') || name.includes('gel')) { prod.image = categorizedImages['Beauty'][2]; assigned = true; }
                } else if (cat === 'Home') {
                    if (name.includes('mug') || name.includes('bottle')) { prod.image = categorizedImages['Home'][0]; assigned = true; }
                    else if (name.includes('lamp')) { prod.image = categorizedImages['Home'][1]; assigned = true; }
                    else if (name.includes('blanket')) { prod.image = categorizedImages['Home'][3]; assigned = true; }
                }

                if (!assigned) {
                    prod.image = categorizedImages[cat][i % categorizedImages[cat].length];
                }
                
                await prod.save();
                updatedCount++;
            }
        }
        
        console.log(`Smart content imagery applied to ${updatedCount} products categorized gracefully.`);
        process.exit();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
});
