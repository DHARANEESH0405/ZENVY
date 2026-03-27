import { Link, useParams } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Card } from 'react-bootstrap';
import { useGetOrderDetailsQuery } from '../slices/ordersApiSlice';
import { formatINR } from '../utils/currencyUtils';

const OrderScreen = () => {
    const { id: orderId } = useParams();
    const { data: order, isLoading, error } = useGetOrderDetailsQuery(orderId);

    return isLoading ? (
        <div className="text-gray-500">Loading Order Data...</div>
    ) : error ? (
        <div className="alert alert-danger">{error?.data?.message || 'Error occurred retrieving order'}</div>
    ) : (
        <>
            <h1 className="fw-bold fs-3 mb-4">Order {order._id}</h1>
            
            {/* ORDER TRACKING VISUAL */}
            <div className="bg-white p-4 rounded-4 shadow-sm mb-4 border tracking-container">
                <h4 className="fw-bold mb-4">Tracking Status: <span className="text-primary">{order.trackingStatus}</span></h4>
                <div className="position-relative d-flex justify-content-between text-center mt-3">
                    <div className="progress position-absolute w-100" style={{ height: '4px', top: '15px', zIndex: 0 }}>
                        <div 
                            className="progress-bar bg-primary" 
                            role="progressbar" 
                            style={{ 
                                width: `${
                                    order.trackingStatus === 'Placed' ? 0 :
                                    order.trackingStatus === 'Processing' ? 25 :
                                    order.trackingStatus === 'Shipped' ? 50 :
                                    order.trackingStatus === 'Out for Delivery' ? 75 :
                                    order.trackingStatus === 'Delivered' ? 100 : 0
                                }%`, 
                                transition: 'width 0.5s ease-in-out' 
                            }}
                        ></div>
                    </div>
                    {['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, index) => {
                        const stepsMap = {
                            'Placed': 0,
                            'Processing': 1,
                            'Shipped': 2,
                            'Out for Delivery': 3,
                            'Delivered': 4
                        };
                        const currentStepIndex = stepsMap[order.trackingStatus] || 0;
                        const isCompleted = index <= currentStepIndex;

                        return (
                            <div key={index} className="tracking-step z-1" style={{ width: '20%' }}>
                                <div 
                                    className={`rounded-circle mx-auto d-flex align-items-center justify-content-center fw-bold transition-all shadow-sm ${isCompleted ? 'bg-primary text-white' : 'bg-light text-secondary border'}`} 
                                    style={{ width: '35px', height: '35px' }}
                                >
                                    {isCompleted ? '✓' : index + 1}
                                </div>
                                <div className={`mt-2 small fw-bold ${isCompleted ? 'text-primary' : 'text-secondary'}`}>
                                    {step}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <Row>
                <Col md={8}>
                    <ListGroup variant="flush">
                        <ListGroup.Item className="border-0 bg-light rounded p-4 mb-4 shadow-sm">
                            <h2 className="fs-4 fw-bold mb-3">Shipping</h2>
                            <p><strong>Name: </strong> {order.user.name}</p>
                            <p><strong>Email: </strong> <a href={`mailto:${order.user.email}`}>{order.user.email}</a></p>
                            <p className="mb-3">
                                <strong>Address: </strong>
                                {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                                {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                            </p>
                            {order.isDelivered ? (
                                <div className="alert alert-success m-0 p-2 border-0 fw-bold">Delivered on {order.deliveredAt.substring(0, 10)}</div>
                            ) : (
                                <div className="alert alert-danger m-0 p-2 border-0 fw-bold">Not Delivered</div>
                            )}
                        </ListGroup.Item>

                        <ListGroup.Item className="border-0 bg-light rounded p-4 mb-4 shadow-sm">
                            <h2 className="fs-4 fw-bold mb-3">Payment Method</h2>
                            <p className="mb-3">
                                <strong>Method: </strong>
                                {order.paymentMethod}
                            </p>
                            {order.isPaid ? (
                                <div className="alert alert-success m-0 p-2 border-0 fw-bold">Paid on {order.paidAt.substring(0, 10)}</div>
                            ) : (
                                <div className="alert alert-danger m-0 p-2 border-0 fw-bold">Not Paid</div>
                            )}
                        </ListGroup.Item>

                        <ListGroup.Item className="border-0 bg-light rounded p-4 shadow-sm">
                            <h2 className="fs-4 fw-bold mb-3">Order Items</h2>
                            {order.orderItems.length === 0 ? (
                                <div className="alert alert-info border-0">Order is empty</div>
                            ) : (
                                <ListGroup variant="flush">
                                    {order.orderItems.map((item, index) => (
                                        <ListGroup.Item key={index} className="bg-transparent border-bottom-0 pb-3">
                                            <Row className="align-items-center">
                                                <Col md={2}>
                                                    <Image src={item.image} alt={item.name} fluid rounded className="border" />
                                                </Col>
                                                <Col>
                                                    <Link to={`/product/${item.product}`} className="text-decoration-none fw-bold text-dark">{item.name}</Link>
                                                </Col>
                                                <Col md={4} className="fw-bold">
                                                    {item.qty} x {formatINR(item.price)} = {formatINR(item.qty * item.price)}
                                                </Col>
                                            </Row>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            )}
                        </ListGroup.Item>
                    </ListGroup>
                </Col>

                <Col md={4}>
                    <Card className="shadow-sm border-0 sticky-top" style={{ top: '20px' }}>
                        <ListGroup variant="flush">
                            <ListGroup.Item className="p-4 bg-light">
                                <h2 className="fs-4 fw-bold mb-0">Order Summary</h2>
                            </ListGroup.Item>
                            
                            <ListGroup.Item className="p-3">
                                <Row>
                                    <Col>Items</Col>
                                    <Col className="text-end fw-semibold">{formatINR(order.itemsPrice)}</Col>
                                </Row>
                            </ListGroup.Item>

                            <ListGroup.Item className="p-3">
                                <Row>
                                    <Col>Shipping</Col>
                                    <Col className="text-end fw-semibold">{formatINR(order.shippingPrice)}</Col>
                                </Row>
                            </ListGroup.Item>

                            <ListGroup.Item className="p-3">
                                <Row>
                                    <Col>Tax</Col>
                                    <Col className="text-end fw-semibold">{formatINR(order.taxPrice)}</Col>
                                </Row>
                            </ListGroup.Item>

                            <ListGroup.Item className="p-3 border-0">
                                <Row>
                                    <Col className="fs-5 fw-bold">Total</Col>
                                    <Col className="fs-5 fw-bold text-success text-end">{formatINR(order.totalPrice)}</Col>
                                </Row>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </>
    );
};

export default OrderScreen;
