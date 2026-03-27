import { useEffect, useState } from 'react';
import { Card, Button, Container } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { useGetOrderDetailsQuery } from '../slices/ordersApiSlice';
import { FaCheckCircle } from 'react-icons/fa';

const OrderSuccessScreen = () => {
    const { id: orderId } = useParams();
    const { data: order, isLoading, error } = useGetOrderDetailsQuery(orderId);
    
    // Animation state trigger
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        // Trigger CSS animation sequences smoothly after mount
        const timer = setTimeout(() => {
            setAnimate(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    // Inline CSS for the animations avoiding external dependencies
    const checkmarkAnimation = `
        @keyframes scaleUp {
            0% { transform: scale(0); opacity: 0; }
            50% { transform: scale(1.2); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeUp {
            0% { transform: translateY(20px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
        }
    `;

    return (
        <Container className="py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <style>{checkmarkAnimation}</style>
            
            {isLoading ? (
                <div className="text-secondary fw-bold fs-5">Processing Order Details...</div>
            ) : error ? (
                <div className="alert alert-danger shadow-sm border-0 rounded-4">
                    {error?.data?.message || 'Error occurred fetching order details'}
                </div>
            ) : (
                <Card 
                    className="shadow border-0 rounded-4 p-5 text-center bg-white" 
                    style={{ 
                        maxWidth: '600px', 
                        width: '100%',
                        opacity: animate ? 1 : 0,
                        transform: animate ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                >
                    <div 
                        className="mb-4 d-flex justify-content-center"
                        style={{
                            animation: animate ? 'scaleUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' : 'none',
                            opacity: 0
                        }}
                    >
                        <FaCheckCircle size={100} className="text-success" />
                    </div>

                    <h1 
                        className="fw-bold fs-2 text-dark mb-3"
                        style={{
                            animation: animate ? 'fadeUp 0.6s ease forwards' : 'none',
                            animationDelay: '0.2s',
                            opacity: 0
                        }}
                    >
                        Order Placed Successfully!
                    </h1>
                    
                    <p 
                        className="text-muted fs-5 mb-4"
                        style={{
                            animation: animate ? 'fadeUp 0.6s ease forwards' : 'none',
                            animationDelay: '0.3s',
                            opacity: 0
                        }}
                    >
                        Your order has been confirmed and is being processed.
                    </p>

                    <div 
                        className="bg-light p-4 rounded-4 text-start mb-5 shadow-sm border"
                        style={{
                            animation: animate ? 'fadeUp 0.6s ease forwards' : 'none',
                            animationDelay: '0.4s',
                            opacity: 0
                        }}
                    >
                        <Row className="mb-2">
                            <Col xs={4} className="text-muted fw-bold">Order ID</Col>
                            <Col xs={8} className="fw-bold">{order._id}</Col>
                        </Row>
                        <Row className="mb-2">
                            <Col xs={4} className="text-muted fw-bold">Delivery Ref</Col>
                            <Col xs={8} className="fw-bold text-success">
                                {order.shippingAddress?.deliveryOption || 'Standard'}
                            </Col>
                        </Row>
                        <Row>
                            <Col xs={4} className="text-muted fw-bold">Est. Delivery</Col>
                            <Col xs={8} className="fw-bold text-primary">
                                {order.shippingAddress?.estimatedDelivery 
                                    ? new Date(order.shippingAddress.estimatedDelivery).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) 
                                    : 'Within 3-5 Business Days'}
                            </Col>
                        </Row>
                    </div>

                    <div 
                        className="d-flex flex-column flex-sm-row gap-3 justify-content-center"
                        style={{
                            animation: animate ? 'fadeUp 0.6s ease forwards' : 'none',
                            animationDelay: '0.5s',
                            opacity: 0
                        }}
                    >
                        <Link 
                            to="/profile" 
                            className="btn btn-outline-dark fw-bold px-4 py-3"
                            style={{ borderRadius: '8px' }}
                        >
                            Go to Orders
                        </Link>
                        <Link 
                            to="/" 
                            className="btn btn-primary text-white shadow-sm fw-bold px-4 py-3 border-0"
                            style={{ 
                                background: 'linear-gradient(90deg, #2563eb, #3b82f6)', 
                                borderRadius: '8px' 
                            }}
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </Card>
            )}
        </Container>
    );
};

export default OrderSuccessScreen;
