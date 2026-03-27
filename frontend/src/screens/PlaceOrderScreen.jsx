import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col, ListGroup, Image, Card, Button } from 'react-bootstrap';
import CheckoutSteps from '../components/CheckoutSteps';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';
import { formatINR } from '../utils/currencyUtils';

const PlaceOrderScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cart = useSelector((state) => state.cart);
    const { shippingAddress, paymentMethod, cartItems, itemsPrice, shippingPrice, taxPrice, totalPrice } = cart;

    useEffect(() => {
        if (!shippingAddress.address) {
            navigate('/shipping');
        } else if (!paymentMethod) {
            navigate('/payment');
        }
    }, [shippingAddress.address, paymentMethod, navigate]);

    const [createOrder, { isLoading, error }] = useCreateOrderMutation();

    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cartItems,
                shippingAddress,
                paymentMethod,
                itemsPrice,
                shippingPrice,
                taxPrice,
                totalPrice,
            }).unwrap();

            dispatch(clearCartItems());
            navigate(`/order-success/${res._id}`); // Navigate to new Success Screen
        } catch (err) {
            alert(err);
        }
    };

    return (
        <div className="py-4">
            <CheckoutSteps step1 step2 step3 step4 />
            
            <Row className="g-4">
                <Col md={8}>
                    <Card className="shadow-sm border-0 rounded-4 p-4 p-md-5 bg-white mb-4">
                        <h2 className="fw-bold mb-4">Order Review</h2>
                        
                        <div className="mb-4 pb-4 border-bottom">
                            <h3 className="fs-5 fw-bold mb-3 text-secondary text-uppercase" style={{letterSpacing: '1px'}}>Shipping Details</h3>
                            <p className="mb-1">
                                <strong className="me-2 text-dark">Name:</strong> 
                                {shippingAddress.addressType || 'Home'} Delivery
                            </p>
                            <p className="mb-1">
                                <strong className="me-2 text-dark">Address:</strong> 
                                {shippingAddress.address}, {shippingAddress.city} {shippingAddress.postalCode}, {shippingAddress.country}
                            </p>
                            <p className="mb-1">
                                <strong className="me-2 text-dark">Phone:</strong> 
                                {shippingAddress.phone || 'N/A'}
                            </p>
                            <p className="mb-0 mt-2">
                                <strong className="me-2 text-dark">Delivery:</strong> 
                                <span className={shippingAddress.deliveryOption === 'Express' ? 'text-danger fw-bold' : 'text-success fw-bold'}>
                                    {shippingAddress.deliveryOption} Delivery
                                </span> 
                                <span className="text-muted ms-2">(Est: {shippingAddress.estimatedDelivery})</span>
                            </p>
                        </div>

                        <div className="mb-4 pb-4 border-bottom">
                            <h3 className="fs-5 fw-bold mb-3 text-secondary text-uppercase" style={{letterSpacing: '1px'}}>Payment Method</h3>
                            <p className="mb-0">
                                <strong className="me-2 text-dark">Method:</strong>
                                <span className="fw-bold text-primary">{paymentMethod}</span>
                            </p>
                        </div>

                        <div>
                            <h3 className="fs-5 fw-bold mb-3 text-secondary text-uppercase" style={{letterSpacing: '1px'}}>Order Items</h3>
                            {cartItems.length === 0 ? (
                                <div className="alert alert-info border-0 shadow-sm rounded-3">Your cart is empty</div>
                            ) : (
                                <ListGroup variant="flush">
                                    {cartItems.map((item, index) => (
                                        <ListGroup.Item key={index} className="bg-transparent border-bottom-0 pb-3 px-0">
                                            <Row className="align-items-center">
                                                <Col md={2} xs={3}>
                                                    <Image src={item.image} alt={item.name} fluid rounded className="border p-1 bg-white shadow-sm" />
                                                </Col>
                                                <Col md={6} xs={9}>
                                                    <Link to={`/product/${item.product}`} className="text-decoration-none fw-bold text-dark fs-6">{item.name}</Link>
                                                </Col>
                                                <Col md={4} xs={12} className="fw-bold text-end mt-2 mt-md-0 text-success bg-light rounded py-2 px-3 shadow-sm border">
                                                    {item.qty} x {formatINR(item.price)} = {formatINR(item.qty * item.price)}
                                                </Col>
                                            </Row>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            )}
                        </div>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="shadow-sm border-0 rounded-4 sticky-top" style={{ top: '20px' }}>
                        <ListGroup variant="flush">
                            <ListGroup.Item className="p-4 bg-light rounded-top-4">
                                <h2 className="fs-5 fw-bold mb-0">Order Summary</h2>
                            </ListGroup.Item>
                            
                            <ListGroup.Item className="p-4">
                                <Row className="mb-2">
                                    <Col className="text-muted">Items</Col>
                                    <Col className="text-end fw-semibold">{formatINR(itemsPrice)}</Col>
                                </Row>

                                <Row className="mb-2">
                                    <Col className="text-muted">Shipping {shippingAddress?.deliveryOption === 'Express' ? '(Express)' : ''}</Col>
                                    <Col className="text-end fw-semibold text-danger">
                                        + {shippingPrice > 0 ? formatINR(shippingPrice) : 'Free'}
                                    </Col>
                                </Row>

                                <Row className="mb-3 pb-3 border-bottom">
                                    <Col className="text-muted">Tax</Col>
                                    <Col className="text-end fw-semibold text-danger">
                                        + {formatINR(taxPrice)}
                                    </Col>
                                </Row>

                                <Row className="mb-4">
                                    <Col className="fs-5 fw-bold text-dark">Order Total</Col>
                                    <Col className="fs-4 fw-bold text-success text-end">{formatINR(totalPrice)}</Col>
                                </Row>

                                {error && (
                                    <div className="alert alert-danger mb-4 shadow-sm border-0 rounded-3">
                                        {error.data?.message || 'Error occurred during order placement'}
                                    </div>
                                )}

                                <Button
                                    type="button"
                                    className="w-100 py-3 text-uppercase fw-bold text-white shadow-sm border-0 mb-3"
                                    disabled={cartItems.length === 0 || isLoading}
                                    onClick={placeOrderHandler}
                                    style={{ 
                                        background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)', 
                                        borderRadius: '8px',
                                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(16, 185, 129, 0.4)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
                                    }}
                                >
                                    {isLoading ? 'Processing Securely...' : 'Place Order'}
                                </Button>
                                
                                <Button
                                    type="button"
                                    variant="outline-dark"
                                    className="w-100 py-2 fw-bold"
                                    onClick={() => navigate('/payment')}
                                    style={{ borderRadius: '8px' }}
                                >
                                    Back to Payment
                                </Button>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default PlaceOrderScreen;
