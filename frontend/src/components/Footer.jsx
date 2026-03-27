import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark text-light py-5 mt-5">
            <Container>
                <Row className="g-4">
                    <Col md={3} sm={6}>
                        <h5 className="mb-3 text-uppercase fw-bold">ZENVY</h5>
                        <p className="text-secondary mb-0">
                            We offer the best products at the best prices. Premium quality guaranteed.
                        </p>
                    </Col>
                    
                    <Col md={3} sm={6}>
                        <h5 className="mb-3">About Us</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="#" className="text-secondary text-decoration-none footer-link">Our Story</Link></li>
                            <li className="mb-2"><Link to="#" className="text-secondary text-decoration-none footer-link">Careers</Link></li>
                            <li className="mb-2"><Link to="#" className="text-secondary text-decoration-none footer-link">Press Releases</Link></li>
                        </ul>
                    </Col>

                    <Col md={3} sm={6}>
                        <h5 className="mb-3">Help / Support</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="#" className="text-secondary text-decoration-none footer-link">Contact Us</Link></li>
                            <li className="mb-2"><Link to="#" className="text-secondary text-decoration-none footer-link">Returns & Refunds</Link></li>
                            <li className="mb-2"><Link to="#" className="text-secondary text-decoration-none footer-link">Shipping Info</Link></li>
                        </ul>
                    </Col>

                    <Col md={3} sm={6}>
                        <h5 className="mb-3">Legal & Privacy</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="#" className="text-secondary text-decoration-none footer-link">Privacy Policy</Link></li>
                            <li className="mb-2"><Link to="#" className="text-secondary text-decoration-none footer-link">Terms of Service</Link></li>
                        </ul>
                        <div className="mt-4">
                            <a href="#" className="text-light me-3"><FaFacebook size={24} /></a>
                            <a href="#" className="text-light me-3"><FaTwitter size={24} /></a>
                            <a href="#" className="text-light"><FaInstagram size={24} /></a>
                        </div>
                    </Col>
                </Row>
                
                <hr className="my-4 border-secondary" />
                
                <Row>
                    <Col className="text-center text-secondary">
                        <p className="mb-0">ZENVY &copy; {currentYear}. All Rights Reserved.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
