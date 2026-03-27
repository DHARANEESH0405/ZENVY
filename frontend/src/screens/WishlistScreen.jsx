import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, ListGroup, Image, Button, Card, Container, Alert } from 'react-bootstrap';
import { FaTrash, FaShoppingCart } from 'react-icons/fa';
import { removeFromWishlist } from '../slices/wishlistSlice';
import { addToCart } from '../slices/cartSlice';
import { toast } from 'react-toastify';

const WishlistScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const wishlist = useSelector((state) => state.wishlist);
    const { wishlistItems } = wishlist;

    const removeFromWishlistHandler = (id) => {
        dispatch(removeFromWishlist(id));
        toast.info('Item removed from wishlist');
    };

    const addToCartHandler = (item) => {
        dispatch(addToCart({ ...item, qty: 1 }));
        dispatch(removeFromWishlist(item._id));
        toast.success(`${item.name} moved to Cart`);
        navigate('/cart');
    };

    return (
        <Container>
            <Row>
                <Col md={8}>
                    <h1 style={{ marginBottom: '20px' }}>Your Wishlist</h1>
                    {wishlistItems.length === 0 ? (
                        <Alert variant="info" className="shadow-sm border-0">
                            Your Wishlist is empty <Link to="/" className="ms-2 fw-bold text-decoration-none">Go Back</Link>
                        </Alert>
                    ) : (
                        <ListGroup variant="flush">
                            {wishlistItems.map((item) => (
                                <ListGroup.Item key={item._id} className="py-4 shadow-sm mb-3 rounded border">
                                    <Row className="align-items-center">
                                        <Col md={2} sm={3}>
                                            <Image src={item.image} alt={item.name} fluid rounded className="wishlist-image" />
                                        </Col>
                                        <Col md={4} sm={5}>
                                            <Link to={`/product/${item._id}`} className="text-decoration-none text-primary fw-bold">
                                                {item.name}
                                            </Link>
                                        </Col>
                                        <Col md={2} sm={2} className="fw-bold mt-2 mt-md-0">
                                            ₹{item.price}
                                        </Col>
                                        <Col md={4} sm={12} className="mt-3 mt-md-0 d-flex justify-content-md-end justify-content-start gap-2">
                                            <Button
                                                type="button"
                                                variant="success"
                                                onClick={() => addToCartHandler(item)}
                                                className="btn-sm rounded-pill px-3"
                                            >
                                                <FaShoppingCart className="me-1" /> Move to Cart
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="light"
                                                onClick={() => removeFromWishlistHandler(item._id)}
                                                className="btn-sm text-danger border rounded-pill px-3"
                                            >
                                                <FaTrash />
                                            </Button>
                                        </Col>
                                    </Row>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    )}
                </Col>
                <Col md={4}>
                    <Card className="shadow-sm border-0 rounded-4">
                        <ListGroup variant="flush">
                            <ListGroup.Item className="bg-dark text-light rounded-top-4">
                                <h2>Wishlist Summary</h2>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h4>{wishlistItems.length} {wishlistItems.length === 1 ? 'Item' : 'Items'}</h4>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Button
                                    type="button"
                                    className="btn-block rounded-pill w-100 mt-2 py-2 fw-bold"
                                    disabled={wishlistItems.length === 0}
                                    onClick={() => navigate('/')}
                                >
                                    Continue Shopping
                                </Button>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default WishlistScreen;
