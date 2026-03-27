import Product from '../models/productModel.js';

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
    try {
        const keyword = req.query.keyword
            ? {
                  name: {
                      $regex: req.query.keyword,
                      $options: 'i',
                  },
              }
            : {};
            
        // Filters
        const category = req.query.category && req.query.category !== 'All' ? { category: req.query.category } : {};
        const rating = req.query.rating ? { rating: { $gte: Number(req.query.rating) } } : {};
        const minPrice = req.query.minPrice ? { price: { $gte: Number(req.query.minPrice) } } : {};
        const maxPrice = req.query.maxPrice ? { price: { ...minPrice.price, $lte: Number(req.query.maxPrice) } } : minPrice;

        const filters = { ...keyword, ...category, ...rating, ...maxPrice };

        // Sorting
        const sortOption = req.query.sortOrder === 'lowest' ? { price: 1 } 
                         : req.query.sortOrder === 'highest' ? { price: -1 } 
                         : req.query.sortOrder === 'toprated' ? { rating: -1 } 
                         : { createdAt: -1 };

        // We explicitly remove .limit() and .skip() to ensure the frontend receives the full dataset
        // Client-side React useEffect will handle rendering chunk limits safely without data loss.
        const products = await Product.find(filters).sort(sortOption);
        
        // Return baseline page formatting 
        res.json({ products, page: 1, pages: 1 });
    } catch (error) {
        next(error);
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = async (req, res, next) => {
    try {
        const { rating, comment } = req.body;
        const product = await Product.findById(req.params.id);

        if (product) {
            const alreadyReviewed = product.reviews.find(
                (r) => r.user.toString() === req.user._id.toString()
            );

            if (alreadyReviewed) {
                res.status(400);
                throw new Error('Product already reviewed');
            }

            const review = {
                name: req.user.name,
                rating: Number(rating),
                comment,
                user: req.user._id,
            };

            product.reviews.push(review);
            product.numReviews = product.reviews.length;
            product.rating =
                product.reviews.reduce((acc, item) => item.rating + acc, 0) /
                product.reviews.length;

            await product.save();
            res.status(201).json({ message: 'Review added' });
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Fetch all categories
// @route   GET /api/products/categories
// @access  Public
const getProductsCategories = async (req, res, next) => {
    try {
        const categories = await Product.distinct('category');
        res.json(categories);
    } catch (error) {
        next(error);
    }
};

export { getProducts, getProductById, createProductReview, getProductsCategories };
