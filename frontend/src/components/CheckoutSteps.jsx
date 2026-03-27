import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
    return (
        <Nav className="justify-content-center mb-4 d-flex align-items-center">
            {/* Step 1: Login/Auth (Usually hidden but we map it here if needed, or map to Cart) */}
            <Nav.Item>
                {step1 ? (
                    <Link to="/cart" className="nav-link fw-bold text-success d-flex align-items-center">
                        <FaCheckCircle className="me-2" /> Cart
                    </Link>
                ) : (
                    <Nav.Link disabled className="fw-medium text-muted">Cart</Nav.Link>
                )}
            </Nav.Item>

            {/* Separator */}
            <div className="mx-2 text-muted fw-bold">›</div>

            {/* Step 2: Shipping */}
            <Nav.Item>
                {step2 ? (
                    <Link to="/shipping" className="nav-link fw-bold text-success d-flex align-items-center">
                        {step3 ? <FaCheckCircle className="me-2" /> : null} Shipping
                    </Link>
                ) : (
                    <Nav.Link disabled className="fw-medium text-muted">Shipping</Nav.Link>
                )}
            </Nav.Item>

            {/* Separator */}
            <div className="mx-2 text-muted fw-bold">›</div>

            {/* Step 3: Payment */}
            <Nav.Item>
                {step3 ? (
                    <Link to="/payment" className="nav-link fw-bold text-success d-flex align-items-center">
                        {step4 ? <FaCheckCircle className="me-2" /> : null} Payment
                    </Link>
                ) : (
                    <Nav.Link disabled className="fw-medium text-muted">Payment</Nav.Link>
                )}
            </Nav.Item>

            {/* Separator */}
            <div className="mx-2 text-muted fw-bold">›</div>

            {/* Step 4: Place Order */}
            <Nav.Item>
                {step4 ? (
                    <Link to="/placeorder" className="nav-link fw-bold text-success d-flex align-items-center">
                        Review
                    </Link>
                ) : (
                    <Nav.Link disabled className="fw-medium text-muted">Review</Nav.Link>
                )}
            </Nav.Item>
        </Nav>
    );
};

export default CheckoutSteps;
