import { Container, Row, Col } from 'react-bootstrap';

const FormContainer = ({ children }) => {
    return (
        <Container>
            <Row className="justify-content-md-center mt-4 mb-5">
                <Col xs={12} md={8} lg={6}>
                    <div className="card shadow-sm border-0 p-4 p-md-5 rounded-4 bg-white">
                        {children}
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default FormContainer;
