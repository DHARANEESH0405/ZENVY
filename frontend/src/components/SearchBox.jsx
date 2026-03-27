import { useState, useEffect, useRef } from 'react';
import { Form, Button, ListGroup, Image } from 'react-bootstrap';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import { useGetProductsQuery } from '../slices/productsApiSlice';

const SearchBox = () => {
    const navigate = useNavigate();
    const { keyword: urlKeyword } = useParams();
    const [keyword, setKeyword] = useState(urlKeyword || '');
    const [showDropdown, setShowDropdown] = useState(false);
    
    // Fetch products based on live keyword typing (limit fetching using RTK Query caching)
    const { data: searchResults, isLoading } = useGetProductsQuery({ keyword: keyword.trim() }, { skip: !keyword.trim() });
    
    const dropdownRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const submitHandler = (e) => {
        e.preventDefault();
        setShowDropdown(false);
        if (keyword.trim()) {
            navigate(`/search/${keyword.trim()}`);
        } else {
            navigate('/');
        }
    };

    return (
        <div className="position-relative" ref={dropdownRef}>
            <Form onSubmit={submitHandler} className="d-flex w-100">
                <Form.Control
                    type="text"
                    name="q"
                    onChange={(e) => { 
                        setKeyword(e.target.value); 
                        setShowDropdown(true); 
                    }}
                    onFocus={() => setShowDropdown(true)}
                    value={keyword}
                    placeholder="Search products..."
                    className="me-2 rounded-pill shadow-sm"
                    aria-label="Search"
                    autoComplete="off"
                />
                <Button type="submit" variant="outline-success" className="rounded-pill px-3 shadow-sm border-0 bg-success text-white">
                    <FaSearch />
                </Button>
            </Form>

            {/* Smart Search Dropdown */}
            {showDropdown && keyword.trim() && (
                <ListGroup className="position-absolute w-100 shadow mt-1 rounded-3 z-3 bg-white" style={{ zIndex: 1050, maxHeight: '350px', overflowY: 'auto' }}>
                    {isLoading ? (
                        <ListGroup.Item className="text-center py-3 text-muted">Searching...</ListGroup.Item>
                    ) : searchResults?.products?.length > 0 ? (
                        searchResults.products.slice(0, 5).map((product) => (
                            <ListGroup.Item 
                                key={product._id} 
                                action 
                                onClick={() => {
                                    setShowDropdown(false);
                                    setKeyword(''); // Clear so we don't hold the search context if they are not specifically searching the route
                                    navigate(`/product/${product._id}`);
                                }}
                                className="d-flex align-items-center gap-3 py-2 border-0 border-bottom"
                            >
                                <Image src={product.image} fluid rounded style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
                                <div className="text-truncate fw-bold text-dark" style={{ flex: 1, fontSize: '0.9rem' }}>
                                    {product.name}
                                </div>
                            </ListGroup.Item>
                        ))
                    ) : (
                        <ListGroup.Item className="text-center py-3 text-danger fw-bold">No results found</ListGroup.Item>
                    )}
                    {searchResults?.products?.length > 5 && (
                        <ListGroup.Item 
                            action 
                            className="text-center text-primary fw-bold py-2 bg-light"
                            onClick={submitHandler}
                        >
                            View all {searchResults.products.length} results
                        </ListGroup.Item>
                    )}
                </ListGroup>
            )}
        </div>
    );
};

export default SearchBox;
