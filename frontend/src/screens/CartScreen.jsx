import { Link, useNavigate } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Form, Button, Card } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../slices/cartSlice';
import { formatINR } from '../utils/currencyUtils';

const CartScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cart = useSelector((state) => state.cart);
    const { cartItems } = cart;

    const addToCartHandler = async (product, qty) => {
        dispatch(addToCart({ ...product, qty }));
    };

    const removeFromCartHandler = async (id) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        navigate('/login?redirect=/shipping');
    };

    return (
        <Row className="mt-4 gx-5">
            <Col md={8}>
                <h1 className="fw-bold mb-4">Shopping Cart</h1>
                {cartItems.length === 0 ? (
                    <div className="alert alert-info">
                        Your cart is empty <Link to="/" className="fw-bold ms-2">Go Back</Link>
                    </div>
                ) : (
                    <ListGroup variant="flush" className="shadow-sm rounded border">
                        {cartItems.map((item) => (
                            <ListGroup.Item key={item._id} className="p-4 border-bottom">
                                <Row className="align-items-center">
                                    <Col md={2}>
                                        <Image src={item.image} alt={item.name} fluid rounded className="border" />
                                    </Col>
                                    <Col md={4}>
                                        <Link to={`/product/${item._id}`} className="text-decoration-none fw-bold text-dark fs-5">
                                            {item.name}
                                        </Link>
                                    </Col>
                                    <Col md={2} className="fw-bold text-success fs-5">
                                        {formatINR(item.price)}
                                    </Col>
                                    <Col md={2}>
                                        <Form.Control
                                            as="select"
                                            value={item.qty}
                                            onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                                            className="shadow-none"
                                        >
                                            {[...Array(item.countInStock).keys()].map((x) => (
                                                <option key={x + 1} value={x + 1}>
                                                    {x + 1}
                                                </option>
                                            ))}
                                        </Form.Control>
                                    </Col>
                                    <Col md={2} className="text-end">
                                        <Button type="button" variant="light" onClick={() => removeFromCartHandler(item._id)} className="text-danger shadow-sm border">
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
                <Card className="shadow-sm border-0 rounded-3 mt-4 mt-md-0 sticky-top" style={{ top: '20px' }}>
                    <ListGroup variant="flush">
                        <ListGroup.Item className="p-4 border-0 pb-2">
                            <h3 className="fw-bold mb-3 text-secondary">
                                Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items
                            </h3>
                            <h2 className="fw-bold text-success">
                                {formatINR(cartItems.reduce((acc, item) => acc + item.qty * item.price, 0))}
                            </h2>
                        </ListGroup.Item>
                        <ListGroup.Item className="p-4 border-0">
                            <Button
                                type="button"
                                className="w-100 py-3 fw-bold text-uppercase"
                                style={{ 
                                    background: 'linear-gradient(to right, #111827, #374151)', 
                                    border: 'none',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                    transition: 'background 0.3s ease, transform 0.2s',
                                }}
                                disabled={cartItems.length === 0}
                                onClick={checkoutHandler}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                Proceed To Checkout
                            </Button>
                        </ListGroup.Item>
                    </ListGroup>
                </Card>
            </Col>
        </Row>
    );
};

export default CartScreen;
