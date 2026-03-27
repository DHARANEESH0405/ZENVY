import { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Badge, NavDropdown, Button } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaHeart, FaSun, FaMoon, FaHome } from 'react-icons/fa';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';
import SearchBox from './SearchBox';
import { resetCart } from '../slices/cartSlice';
import { apiSlice } from '../slices/apiSlice';

const Header = () => {
    const { cartItems } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.auth);
    
    // We will bind wishlistItems once wishlistSlice is ready, defaulting to empty array for now safely
    const wishlistItems = useSelector((state) => state.wishlist?.wishlistItems || []);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [logoutApiCall] = useLogoutMutation();

    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const logoutHandler = async () => {
        try {
            await logoutApiCall().unwrap();
        } catch (err) {
            console.error(err);
        }
        dispatch(logout());
        dispatch(resetCart());
        dispatch(apiSlice.util.resetApiState());
        navigate('/login');
    };

    return (
        <header>
            <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect sticky="top" className="py-3 shadow-sm">
                <Container>
                    <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">ZENVY</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <div className="ms-md-4 mt-3 mt-md-0 w-100" style={{ maxWidth: '600px' }}>
                            <SearchBox />
                        </div>
                        <Nav className="ms-auto align-items-center mt-3 mt-lg-0">
                            <Button variant="link" className="text-light text-decoration-none me-3" onClick={toggleTheme}>
                                {theme === 'light' ? <FaMoon size={20} /> : <FaSun size={20} />}
                            </Button>

                            {/* Desktop Icons (Hidden in Mobile Hamburger Menu to prevent Bottom App Bar redundancy) */}
                            <Nav.Link as={NavLink} to="/" end className="me-3 position-relative d-none d-lg-flex align-items-center top-nav-link">
                                <FaHome size={20} className="me-1" /> Home
                            </Nav.Link>

                            <Nav.Link as={NavLink} to="/wishlist" className="me-3 position-relative d-none d-lg-flex align-items-center top-nav-link">
                                <FaHeart size={20} className="me-1" /> Wishlist
                                {wishlistItems.length > 0 && (
                                    <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle" style={{ fontSize: '0.65rem' }}>
                                        {wishlistItems.length}
                                    </Badge>
                                )}
                            </Nav.Link>

                            <Nav.Link as={NavLink} to="/cart" className="me-3 position-relative d-none d-lg-flex align-items-center top-nav-link">
                                <FaShoppingCart size={20} className="me-1" /> Cart
                                {cartItems.length > 0 && (
                                    <Badge pill bg="warning" text="dark" className="position-absolute top-0 start-100 translate-middle" style={{ fontSize: '0.65rem' }}>
                                        {cartItems.reduce((a, c) => a + c.qty, 0)}
                                    </Badge>
                                )}
                            </Nav.Link>
                            
                            {userInfo ? (
                                <NavDropdown title={<span><FaUser className="me-1" />{userInfo.name}</span>} id="username" align="end" className="top-nav-link">
                                    <NavDropdown.Item as={Link} to="/profile">
                                        Profile
                                    </NavDropdown.Item>
                                    <NavDropdown.Item onClick={logoutHandler}>
                                        Logout
                                    </NavDropdown.Item>
                                </NavDropdown>
                            ) : (
                                <Nav.Link as={NavLink} to="/login" className="d-none d-lg-flex align-items-center top-nav-link">
                                    <FaUser size={20} className="me-1" /> Sign In
                                </Nav.Link>
                            )}

                            {/* Admin Dropdown */}
                            {userInfo && userInfo.isAdmin && (
                                <NavDropdown title="Admin" id="adminmenu" align="end" className="ms-lg-3 top-nav-link">
                                    <NavDropdown.Item as={Link} to="/admin/productlist">
                                        Products
                                    </NavDropdown.Item>
                                    <NavDropdown.Item as={Link} to="/admin/userlist">
                                        Users
                                    </NavDropdown.Item>
                                    <NavDropdown.Item as={Link} to="/admin/orderlist">
                                        Orders
                                    </NavDropdown.Item>
                                </NavDropdown>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            {/* Mobile Bottom Navigation Bar (Appears only on lg screens and below) */}
            <div className="mobile-bottom-nav d-lg-none">
                <NavLink to="/" end className="bottom-nav-item">
                    <FaHome size={22} className="nav-icon" />
                    <span>Home</span>
                </NavLink>
                
                <NavLink to="/wishlist" className="bottom-nav-item position-relative">
                    <FaHeart size={22} className="nav-icon" />
                    <span>Wishlist</span>
                    {wishlistItems.length > 0 && (
                        <Badge pill bg="danger" className="position-absolute translate-middle mobile-badge border border-white">
                            {wishlistItems.length}
                        </Badge>
                    )}
                </NavLink>
                
                <NavLink to="/cart" className="bottom-nav-item position-relative">
                    <FaShoppingCart size={22} className="nav-icon" />
                    <span>Cart</span>
                    {cartItems.length > 0 && (
                        <Badge pill bg="warning" text="dark" className="position-absolute translate-middle mobile-badge border border-white">
                            {cartItems.reduce((a, c) => a + c.qty, 0)}
                        </Badge>
                    )}
                </NavLink>
                
                {userInfo ? (
                    <NavLink to="/profile" className="bottom-nav-item">
                        <FaUser size={22} className="nav-icon" />
                        <span>Profile</span>
                    </NavLink>
                ) : (
                    <NavLink to="/login" className="bottom-nav-item">
                        <FaUser size={22} className="nav-icon" />
                        <span>Login</span>
                    </NavLink>
                )}
            </div>
        </header>
    );
};

export default Header;
