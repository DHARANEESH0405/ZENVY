import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Button } from 'react-bootstrap';
import { useLoginMutation } from '../slices/usersApiSlice';
import { setCredentials } from '../slices/authSlice';
import FormContainer from '../components/FormContainer';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [login, { isLoading, error }] = useLoginMutation();

    const { userInfo } = useSelector((state) => state.auth);

    const { search } = useLocation();
    const sp = new URLSearchParams(search);
    const redirect = sp.get('redirect') || '/';

    useEffect(() => {
        if (userInfo) {
            navigate(redirect);
        }
    }, [navigate, redirect, userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const res = await login({ email, password }).unwrap();
            dispatch(setCredentials({ ...res }));
            navigate(redirect);
        } catch (err) {
            // Error handling is managed by UI below
        }
    };

    return (
        <FormContainer>
            <h1 className="fw-bold fs-2 mb-4 text-dark text-center tracking-tight">Sign In</h1>
            <p className="text-secondary text-center mb-5">Login to access your profile and cart details.</p>
            
            {error && (
                <div className="alert alert-danger shadow-sm border-0 rounded-3 mb-4">
                    {error?.data?.message || error.error || 'Failed to authenticate'}
                </div>
            )}

            <Form onSubmit={submitHandler}>
                <Form.Group className="mb-4" controlId="email">
                    <Form.Label className="fw-bold text-secondary text-uppercase" style={{fontSize: '0.85rem', letterSpacing: '1px'}}>Email Address</Form.Label>
                    <Form.Control
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        required
                        onChange={(e) => setEmail(e.target.value)}
                        className="py-3 px-3 shadow-none border-secondary-subtle focus-ring focus-ring-primary bg-light bg-opacity-50"
                        style={{ borderRadius: '8px', transition: 'all 0.2s' }}
                    />
                </Form.Group>

                <Form.Group className="mb-5" controlId="password">
                    <Form.Label className="fw-bold text-secondary text-uppercase" style={{fontSize: '0.85rem', letterSpacing: '1px'}}>Password</Form.Label>
                    <Form.Control
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        required
                        onChange={(e) => setPassword(e.target.value)}
                        className="py-3 px-3 shadow-none border-secondary-subtle focus-ring focus-ring-primary bg-light bg-opacity-50"
                        style={{ borderRadius: '8px', transition: 'all 0.2s' }}
                    />
                </Form.Group>

                <Button
                    type="submit"
                    variant="primary"
                    disabled={isLoading}
                    className="w-100 py-3 fw-bold text-white shadow-sm border-0 mb-4"
                    style={{ 
                        background: 'linear-gradient(90deg, #2563eb, #3b82f6)', 
                        borderRadius: '8px',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(37, 99, 235, 0.4)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 2px 4px 0 rgba(0, 0, 0, 0.05)';
                    }}
                >
                    {isLoading ? 'Authenticating...' : 'Sign In securely'}
                </Button>

                <div className="text-center mt-2 border-top pt-4">
                    <span className="text-secondary fw-medium">New Customer? </span>
                    <Link 
                        to={redirect ? `/register?redirect=${redirect}` : '/register'} 
                        className="fw-bold text-primary text-decoration-none ms-1"
                        style={{ transition: 'color 0.2s' }}
                        onMouseOver={(e) => e.target.style.color = '#1d4ed8'}
                        onMouseOut={(e) => e.target.style.color = ''}
                    >
                        Register Here
                    </Link>
                </div>
            </Form>
        </FormContainer>
    );
};

export default LoginScreen;
