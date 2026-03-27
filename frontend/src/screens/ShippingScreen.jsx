import { useState } from 'react';
import { Form, Button, Row, Col, ListGroup, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveShippingAddress } from '../slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';
import { formatINR } from '../utils/currencyUtils';

const ShippingScreen = () => {
    const cart = useSelector((state) => state.cart);
    const { shippingAddress, cartItems, itemsPrice, shippingPrice, totalPrice } = cart;

    const [address, setAddress] = useState(shippingAddress?.address || '');
    const [city, setCity] = useState(shippingAddress?.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
    const [country, setCountry] = useState(shippingAddress?.country || '');
    const [phone, setPhone] = useState(shippingAddress?.phone || '');
    const [addressType, setAddressType] = useState(shippingAddress?.addressType || 'Home');
    const [deliveryOption, setDeliveryOption] = useState(shippingAddress?.deliveryOption || 'Standard');
    const [saveAddress, setSaveAddress] = useState(true);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Calculate Estimated Delivery
    const getEstimatedDelivery = () => {
        const date = new Date();
        const daysToAdd = deliveryOption === 'Express' ? 2 : 5;
        date.setDate(date.getDate() + daysToAdd);
        return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    };

    const submitHandler = (e) => {
        e.preventDefault();
        
        if (!phone || phone.length < 10) {
            alert('Please enter a valid phone number');
            return;
        }

        dispatch(saveShippingAddress({ 
            address, 
            city, 
            postalCode, 
            country,
            phone,
            addressType,
            deliveryOption,
            estimatedDelivery: getEstimatedDelivery(),
            saveAddress
        }));
        navigate('/payment');
    };

    return (
        <div className="py-4">
            <CheckoutSteps step1 step2 />
            <Row className="g-4">
                <Col md={8}>
                    <Card className="shadow-sm border-0 rounded-4 p-4 p-md-5 bg-white">
                        <h2 className="fw-bold mb-4">Shipping Details</h2>
                        <Form onSubmit={submitHandler}>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="phone">
                                        <Form.Label className="fw-bold text-secondary text-uppercase" style={{fontSize: '0.80rem'}}>Phone Number</Form.Label>
                                        <Form.Control
                                            type="tel"
                                            placeholder="Enter Phone Number"
                                            value={phone}
                                            required
                                            onChange={(e) => setPhone(e.target.value)}
                                            className="py-2 px-3 shadow-none border-secondary-subtle focus-ring focus-ring-primary"
                                            style={{ borderRadius: '6px' }}
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="addressType">
                                        <Form.Label className="fw-bold text-secondary text-uppercase" style={{fontSize: '0.80rem'}}>Address Type</Form.Label>
                                        <Form.Select 
                                            value={addressType}
                                            onChange={(e) => setAddressType(e.target.value)}
                                            className="py-2 px-3 shadow-none border-secondary-subtle focus-ring focus-ring-primary"
                                            style={{ borderRadius: '6px' }}
                                        >
                                            <option value="Home">Home (All day delivery)</option>
                                            <option value="Work">Work (Delivery between 10 AM - 5 PM)</option>
                                            <option value="Other">Other</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group className="mb-3" controlId="address">
                                <Form.Label className="fw-bold text-secondary text-uppercase" style={{fontSize: '0.80rem'}}>Address</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter full address"
                                    value={address}
                                    required
                                    onChange={(e) => setAddress(e.target.value)}
                                    className="py-2 px-3 shadow-none border-secondary-subtle focus-ring focus-ring-primary"
                                    style={{ borderRadius: '6px' }}
                                />
                            </Form.Group>

                            <Row>
                                <Col md={4}>
                                    <Form.Group className="mb-3" controlId="city">
                                        <Form.Label className="fw-bold text-secondary text-uppercase" style={{fontSize: '0.80rem'}}>City</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="City"
                                            value={city}
                                            required
                                            onChange={(e) => setCity(e.target.value)}
                                            className="py-2 px-3 shadow-none border-secondary-subtle"
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={4}>
                                    <Form.Group className="mb-3" controlId="postalCode">
                                        <Form.Label className="fw-bold text-secondary text-uppercase" style={{fontSize: '0.80rem'}}>Postal Code</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Code"
                                            value={postalCode}
                                            required
                                            onChange={(e) => setPostalCode(e.target.value)}
                                            className="py-2 px-3 shadow-none border-secondary-subtle"
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={4}>
                                    <Form.Group className="mb-3" controlId="country">
                                        <Form.Label className="fw-bold text-secondary text-uppercase" style={{fontSize: '0.80rem'}}>Country</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Country"
                                            value={country}
                                            required
                                            onChange={(e) => setCountry(e.target.value)}
                                            className="py-2 px-3 shadow-none border-secondary-subtle"
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group className="mb-4 mt-2">
                                <Form.Check 
                                    type="checkbox" 
                                    id="saveDefault" 
                                    label="Save this address for future checkouts" 
                                    checked={saveAddress}
                                    onChange={(e) => setSaveAddress(e.target.checked)}
                                    className="text-muted fw-medium"
                                />
                            </Form.Group>

                            <h3 className="fs-5 fw-bold mb-3 border-top pt-4">Delivery Options</h3>
                            <div className="d-flex flex-column gap-3 mb-4">
                                <div 
                                    className={`p-3 border rounded-3 shadow-sm d-flex align-items-center ${deliveryOption === 'Standard' ? 'border-primary bg-primary bg-opacity-10' : 'bg-white'}`}
                                    onClick={() => setDeliveryOption('Standard')}
                                    style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                                >
                                    <Form.Check
                                        type="radio"
                                        name="deliveryOption"
                                        value="Standard"
                                        checked={deliveryOption === 'Standard'}
                                        onChange={(e) => setDeliveryOption(e.target.value)}
                                        className="me-3"
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    <div>
                                        <span className="fw-bold d-block">Standard Delivery (Free)</span>
                                        <span className="text-muted small">Est. Delivery: {
                                            new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
                                        }</span>
                                    </div>
                                </div>

                                <div 
                                    className={`p-3 border rounded-3 shadow-sm d-flex align-items-center ${deliveryOption === 'Express' ? 'border-primary bg-primary bg-opacity-10' : 'bg-white'}`}
                                    onClick={() => setDeliveryOption('Express')}
                                    style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                                >
                                    <Form.Check
                                        type="radio"
                                        name="deliveryOption"
                                        value="Express"
                                        checked={deliveryOption === 'Express'}
                                        onChange={(e) => setDeliveryOption(e.target.value)}
                                        className="me-3"
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    <div>
                                        <span className="fw-bold d-block">Express Delivery (₹99)</span>
                                        <span className="text-muted small">Est. Delivery: {
                                            new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
                                        }</span>
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex justify-content-between align-items-center mt-5">
                                <Button type="button" variant="outline-dark" className="px-4 py-2 fw-bold" style={{ borderRadius: '8px' }} onClick={() => navigate('/cart')}>
                                    Back to Cart
                                </Button>
                                <Button 
                                    type="submit" 
                                    variant="primary" 
                                    className="px-4 py-2 fw-bold text-white shadow-sm border-0"
                                    style={{ background: 'linear-gradient(90deg, #2563eb, #3b82f6)', borderRadius: '8px' }}
                                >
                                    Continue to Payment
                                </Button>
                            </div>
                        </Form>
                    </Card>
                </Col>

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
                                    <Col className="text-muted">Shipping</Col>
                                    <Col className="text-end fw-semibold">
                                        {deliveryOption === 'Express' ? formatINR(1.19) : (shippingPrice > 0 ? formatINR(shippingPrice) : 'Free')}
                                    </Col>
                                </Row>

                                <Row className="mb-3 pb-3 border-bottom">
                                    <Col className="text-muted">Estimated Tax</Col>
                                    <Col className="text-end fw-semibold text-muted">Calculated next step</Col>
                                </Row>

                                <Row>
                                    <Col className="fs-5 fw-bold">Subtotal</Col>
                                    <Col className="fs-5 fw-bold text-success text-end">
                                        {formatINR((Number(itemsPrice) + (deliveryOption === 'Express' ? 1.19 : (shippingPrice > 0 ? Number(shippingPrice) : 0))).toFixed(2))}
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

export default ShippingScreen;
