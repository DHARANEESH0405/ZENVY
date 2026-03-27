import { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Card, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CheckoutSteps from '../components/CheckoutSteps';
import { savePaymentMethod } from '../slices/cartSlice';
import { FaPaypal, FaStripe, FaCreditCard } from 'react-icons/fa';
import { formatINR } from '../utils/currencyUtils';

const PaymentScreen = () => {
    const navigate = useNavigate();
    const cart = useSelector((state) => state.cart);
    const { shippingAddress, cartItems, itemsPrice, shippingPrice, taxPrice, totalPrice } = cart;

    useEffect(() => {
        if (!shippingAddress.address) {
            navigate('/shipping');
        }
    }, [navigate, shippingAddress]);

    const [paymentMethod, setPaymentMethod] = useState('PayPal');
    const dispatch = useDispatch();

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(savePaymentMethod(paymentMethod));
        navigate('/placeorder');
    };

    return (
        <div className="py-4">
            <CheckoutSteps step1 step2 step3 />
            
            <Row className="g-4">
                <Col md={8}>
                    <Card className="shadow-sm border-0 rounded-4 p-4 p-md-5 bg-white">
                        <h2 className="fw-bold mb-4">Payment Method</h2>
                        <Form onSubmit={submitHandler}>
                            <Form.Group className="mb-4">
                                <Form.Label as="legend" className="fw-bold text-secondary text-uppercase mb-3" style={{fontSize: '0.80rem', letterSpacing: '1px'}}>Select Secure Method</Form.Label>
                                
                                <div className="d-flex flex-column gap-3">
                                    <div 
                                        className={`p-4 border rounded-3 shadow-sm d-flex align-items-center ${paymentMethod === 'PayPal' ? 'border-primary bg-primary bg-opacity-10' : 'bg-white'}`}
                                        onClick={() => setPaymentMethod('PayPal')}
                                        style={{ cursor: 'pointer', transition: 'all 0.2s ease-in-out' }}
                                    >
                                        <Form.Check
                                            type="radio"
                                            id="PayPal"
                                            name="paymentMethod"
                                            value="PayPal"
                                            checked={paymentMethod === 'PayPal'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                            className="me-4"
                                            onClick={(e) => e.stopPropagation()}
                                        />
                                        <div className="d-flex align-items-center flex-grow-1">
                                            <div className="bg-white p-2 border rounded me-3 shadow-sm">
                                                <FaPaypal size={28} className="text-primary" />
                                            </div>
                                            <div className="bg-white p-2 border rounded me-4 shadow-sm">
                                                <FaCreditCard size={28} className="text-secondary" />
                                            </div>
                                            <div>
                                                <span className="fw-bold fs-5 text-dark d-block">PayPal or Credit Card</span>
                                                <span className="text-muted small">You will be redirected securely.</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div 
                                        className="p-4 border rounded-3 shadow-sm d-flex align-items-center bg-light text-muted"
                                        style={{ opacity: 0.6, cursor: 'not-allowed', transition: 'all 0.2s ease-in-out' }}
                                    >
                                        <Form.Check
                                            type="radio"
                                            id="Stripe"
                                            name="paymentMethod"
                                            value="Stripe"
                                            disabled
                                            className="me-4"
                                        />
                                        <div className="d-flex align-items-center flex-grow-1">
                                            <div className="bg-white p-2 border rounded me-4 shadow-sm">
                                                <FaStripe size={28} className="text-secondary opacity-50" />
                                            </div>
                                            <div>
                                                <span className="fw-bold fs-5 text-decoration-line-through d-block">Stripe Gateway</span>
                                                <span className="text-muted small text-decoration-line-through">Currently unavailable in your region.</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Form.Group>

                            <div className="d-flex justify-content-between align-items-center mt-5">
                                <Button type="button" variant="outline-dark" className="px-4 py-2 fw-bold" style={{ borderRadius: '8px' }} onClick={() => navigate('/shipping')}>
                                    Back to Shipping
                                </Button>
                                <Button 
                                    type="submit" 
                                    variant="primary" 
                                    className="px-4 py-2 fw-bold text-white shadow-sm border-0"
                                    style={{ background: 'linear-gradient(90deg, #2563eb, #3b82f6)', borderRadius: '8px' }}
                                >
                                    Proceed to Review
                                </Button>
                            </div>
                        </Form>
                    </Card>
                </Col>

                {/* Right Column Summary matching shipping layout */}
                <Col md={4}>
                    <Card className="shadow-sm border-0 rounded-4 sticky-top" style={{ top: '20px' }}>
                        <ListGroup variant="flush">
                            <ListGroup.Item className="p-4 bg-light rounded-top-4">
                                <h2 className="fs-5 fw-bold mb-0">Order Summary</h2>
                            </ListGroup.Item>
                            
                            <ListGroup.Item className="p-4">
                                <div className="d-flex flex-column gap-3 mb-4">
                                    {cartItems.map((item, index) => (
                                        <div key={index} className="d-flex align-items-center gap-3">
                                            <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'contain' }} className="border rounded bg-white p-1" />
                                            <div className="flex-grow-1">
                                                <div className="fw-bold text-truncate" style={{ maxWidth: '150px', fontSize: '0.9rem' }}>{item.name}</div>
                                                <div className="text-muted small">{item.qty} x {formatINR(item.price)}</div>
                                            </div>
                                            <div className="fw-bold fs-6">{formatINR(item.qty * item.price)}</div>
                                        </div>
                                    ))}
                                </div>

                                <Row className="mb-2">
                                    <Col className="text-muted">Items Total</Col>
                                    <Col className="text-end fw-semibold">{formatINR(itemsPrice)}</Col>
                                </Row>

                                <Row className="mb-2">
                                    <Col className="text-muted">Shipping {shippingAddress?.deliveryOption === 'Express' ? '(Express)' : ''}</Col>
                                    <Col className="text-end fw-semibold">
                                        {shippingPrice > 0 ? formatINR(shippingPrice) : 'Free'}
                                    </Col>
                                </Row>

                                <Row className="mb-3 pb-3 border-bottom">
                                    <Col className="text-muted">Estimated Tax</Col>
                                    <Col className="text-end fw-semibold">
                                        {formatINR(taxPrice)}
                                    </Col>
                                </Row>

                                <Row>
                                    <Col className="fs-5 fw-bold">Grand Total</Col>
                                    <Col className="fs-5 fw-bold text-success text-end">
                                        {formatINR(totalPrice)}
                                    </Col>
                                </Row>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default PaymentScreen;
