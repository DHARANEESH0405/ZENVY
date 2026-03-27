import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Row, Col, Image, ListGroup, Card, Button, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useGetProductDetailsQuery, useCreateReviewMutation } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';
import { addToWishlist } from '../slices/wishlistSlice';
import Rating from '../components/Rating';
import { formatINR } from '../utils/currencyUtils';
import { FaHeart } from 'react-icons/fa';
import { toast } from 'react-toastify';

const ProductScreen = () => {
    const { id: productId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [qty, setQty] = useState(1);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    const { userInfo } = useSelector((state) => state.auth);

    const { data: product, isLoading, error, refetch } = useGetProductDetailsQuery(productId);
    const [createReview, { isLoading: loadingProductReview }] = useCreateReviewMutation();

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await createReview({
                productId,
                rating,
                comment,
            }).unwrap();
            refetch();
            toast.success('Review added');
            setRating(0);
            setComment('');
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/cart');
    };

    return (
        <>
            <Link className="btn btn-outline-dark my-3" to="/">
                Go Back
            </Link>

            {isLoading ? (
                <div className="text-center mt-5">Loading product data...</div>
            ) : error ? (
                <div className="alert alert-danger">{error?.data?.message || 'Error occurred'}</div>
            ) : (
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <Row className="gx-5">
                        <Col md={6} className="d-flex justify-content-center align-items-center mb-4">
                            <div 
                                className="rounded shadow p-4 bg-white position-relative overflow-hidden w-100 d-flex justify-content-center align-items-center"
                                style={{ height: '500px', cursor: 'zoom-in' }}
                            >
                                <Image 
                                    src={product.image} 
                                    alt={product.name} 
                                    fluid 
                                    className="transition-transform w-100 h-100" 
                                    style={{ 
                                        objectFit: 'contain', 
                                        transition: 'transform 0.4s ease-in-out' 
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.4)'}
                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                    onMouseMove={(e) => {
                                        const { left, top, width, height } = e.currentTarget.parentElement.getBoundingClientRect();
                                        const x = (e.clientX - left) / width * 100;
                                        const y = (e.clientY - top) / height * 100;
                                        e.currentTarget.style.transformOrigin = `${x}% ${y}%`;
                                    }}
                                />
                            </div>
                        </Col>

                        <Col md={6}>
                            <ListGroup variant="flush" className="mb-4">
                                <ListGroup.Item className="border-0 px-0 pb-3">
                                    <h2 className="fw-bold m-0">{product.name}</h2>
                                    <p className="text-muted mt-2">{product.brand} | {product.category}</p>
                                </ListGroup.Item>
                                
                                <ListGroup.Item className="border-0 px-0 py-2">
                                    <Rating value={product.rating} text={`${product.numReviews} reviews`} />
                                </ListGroup.Item>

                                <ListGroup.Item className="border-0 px-0 py-3">
                                    <h3 className="fw-bold text-success mb-0">{formatINR(product.price)}</h3>
                                </ListGroup.Item>

                                <ListGroup.Item className="border-0 px-0 py-3">
                                    <p className="fs-6 text-secondary mb-0" style={{ lineHeight: '1.6' }}>
                                        {product.description}
                                    </p>
                                </ListGroup.Item>
                            </ListGroup>

                            <Card className="border-0 shadow-sm rounded-3">
                                <ListGroup variant="flush">
                                    <ListGroup.Item className="d-flex justify-content-between align-items-center py-3">
                                        <span className="fw-bold">Status:</span>
                                        <span className={product.countInStock > 0 ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                                            {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}
                                        </span>
                                    </ListGroup.Item>

                                    {product.countInStock > 0 && (
                                        <ListGroup.Item className="d-flex justify-content-between align-items-center py-3">
                                            <span className="fw-bold">Qty:</span>
                                            <Form.Control
                                                as="select"
                                                value={qty}
                                                onChange={(e) => setQty(Number(e.target.value))}
                                                className="w-auto ms-auto shadow-none"
                                            >
                                                {[...Array(product.countInStock).keys()].map((x) => (
                                                    <option key={x + 1} value={x + 1}>
                                                        {x + 1}
                                                    </option>
                                                ))}
                                            </Form.Control>
                                        </ListGroup.Item>
                                    )}

                                    <ListGroup.Item className="p-3">
                                        <Button
                                            className="w-100 py-3 text-uppercase fw-bold checkout-btn mb-2"
                                            style={{ 
                                                background: 'linear-gradient(to right, #2563eb, #3b82f6)', 
                                                border: 'none',
                                                borderRadius: '8px',
                                                boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.39)',
                                                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                                            }}
                                            type="button"
                                            disabled={product.countInStock === 0}
                                            onClick={addToCartHandler}
                                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                        >
                                            Add To Cart
                                        </Button>
                                        <Button
                                            className="w-100 py-3 text-uppercase fw-bold text-danger bg-light"
                                            style={{ 
                                                border: '2px solid #dc3545',
                                                borderRadius: '8px',
                                                transition: 'all 0.2s ease'
                                            }}
                                            type="button"
                                            onClick={() => {
                                                dispatch(addToWishlist(product));
                                                toast.success('Added to Wishlist');
                                            }}
                                            onMouseOver={(e) => {
                                                e.currentTarget.style.background = '#dc3545';
                                                e.currentTarget.style.color = '#fff';
                                            }}
                                            onMouseOut={(e) => {
                                                e.currentTarget.style.background = '#f8f9fa';
                                                e.currentTarget.style.color = '#dc3545';
                                            }}
                                        >
                                            <FaHeart className="me-2" /> Add To Wishlist
                                        </Button>
                                    </ListGroup.Item>
                                </ListGroup>
                            </Card>
                        </Col>
                    </Row>

                    {/* REVIEWS SECTION */}
                    <Row className="review-section mt-5">
                        <Col md={6}>
                            <h3 className="mb-4">Reviews</h3>
                            {product.reviews.length === 0 && <div className="alert alert-info">No Reviews Yet</div>}
                            <ListGroup variant="flush">
                                {product.reviews.map((review) => (
                                    <ListGroup.Item key={review._id} className="border-0 shadow-sm rounded mb-3 p-3">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <strong>{review.name}</strong>
                                            <Rating value={review.rating} />
                                        </div>
                                        <p className="text-secondary small mb-2">{review.createdAt.substring(0, 10)}</p>
                                        <p className="mb-0">{review.comment}</p>
                                    </ListGroup.Item>
                                ))}
                                
                                <ListGroup.Item className="mt-4 border-0 p-4 bg-light shadow-sm rounded">
                                    <h4>Write a Customer Review</h4>
                                    
                                    {userInfo ? (
                                        <Form onSubmit={submitHandler}>
                                            <Form.Group className="mb-3" controlId="rating">
                                                <Form.Label>Rating</Form.Label>
                                                <Form.Control
                                                    as="select"
                                                    value={rating}
                                                    onChange={(e) => setRating(e.target.value)}
                                                >
                                                    <option value="">Select...</option>
                                                    <option value="1">1 - Poor</option>
                                                    <option value="2">2 - Fair</option>
                                                    <option value="3">3 - Good</option>
                                                    <option value="4">4 - Very Good</option>
                                                    <option value="5">5 - Excellent</option>
                                                </Form.Control>
                                            </Form.Group>
                                            <Form.Group className="mb-3" controlId="comment">
                                                <Form.Label>Comment</Form.Label>
                                                <Form.Control
                                                    as="textarea"
                                                    row="3"
                                                    value={comment}
                                                    onChange={(e) => setComment(e.target.value)}
                                                ></Form.Control>
                                            </Form.Group>
                                            <Button
                                                disabled={loadingProductReview}
                                                type="submit"
                                                variant="primary"
                                                className="w-100 fw-bold"
                                            >
                                                {loadingProductReview ? 'Submitting...' : 'Submit Review'}
                                            </Button>
                                        </Form>
                                    ) : (
                                        <div className="alert alert-secondary">
                                            Please <Link to="/login" className="fw-bold text-primary text-decoration-none">sign in</Link> to write a review
                                        </div>
                                    )}
                                </ListGroup.Item>
                            </ListGroup>
                        </Col>
                    </Row>
                </div>
            )}
        </>
    );
};

export default ProductScreen;
