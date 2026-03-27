import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist, removeFromWishlist } from '../slices/wishlistSlice';
import { toast } from 'react-toastify';
import Rating from './Rating';
import { formatINR } from '../utils/currencyUtils';

const Product = ({ product }) => {
    const dispatch = useDispatch();
    const wishlistItems = useSelector((state) => state.wishlist?.wishlistItems || []);
    
    // Check if item is already in wishlist
    const isWishlisted = wishlistItems.some(item => item._id === product._id);

    const toggleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isWishlisted) {
            dispatch(removeFromWishlist(product._id));
            toast.info('Removed from Wishlist');
        } else {
            dispatch(addToWishlist(product));
            toast.success('Added to Wishlist');
        }
    };

    return (
        <Card className="my-3 p-3 rounded h-100 shadow-sm border-0 transition-shadow product-card overflow-hidden position-relative">
            <Button 
                variant="link" 
                className="position-absolute top-0 end-0 m-2 p-1 text-danger z-3" 
                style={{ fontSize: '1.5rem' }}
                onClick={toggleWishlist}
            >
                {isWishlisted ? <FaHeart /> : <FaRegHeart />}
            </Button>
            <Link to={`/product/${product._id}`} className="overflow-hidden d-block">
                <Card.Img 
                    src={product.image} 
                    variant="top" 
                    className="product-image" 
                    onError={(e) => { 
                        e.target.onerror = null; 
                        e.target.src = "https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg?auto=compress&cs=tinysrgb&w=800"; 
                    }}
                />
            </Link>

            <Card.Body className="d-flex flex-column">
                <Link to={`/product/${product._id}`} className="text-decoration-none text-dark">
                    <Card.Title as="div" className="product-title text-truncate">
                        <strong>{product.name}</strong>
                    </Card.Title>
                </Link>

                <Card.Text as="div" className="my-2">
                    <Rating value={product.rating} text={`${product.numReviews} reviews`} />
                </Card.Text>

                <Card.Text as="h4" className="mt-auto pt-2 fw-bold text-success">
                    {formatINR(product.price)}
                </Card.Text>
            </Card.Body>
        </Card>
    );
};

export default Product;
