import { useState, useEffect } from 'react';
import { Row, Col, Form, Button, Card, Badge, Offcanvas } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { useGetProductsQuery, useGetProductsCategoriesQuery } from '../slices/productsApiSlice';
import Product from '../components/Product';
import Paginate from '../components/Paginate';
import { FaFilter, FaSortAmountDown, FaTimes } from 'react-icons/fa';

const HomeScreen = () => {
    const { keyword, pageNumber } = useParams();
    
    // Explicit Client-Side Filter States
    const [category, setCategory] = useState('All');
    const [maxPrice, setMaxPrice] = useState(100000);
    const [rating, setRating] = useState('');
    const [sortOrder, setSortOrder] = useState('latest');
    
    // Explicit array states requested
    const [filteredProducts, setFilteredProducts] = useState([]);
    
    // Native client pagination tracking to harmonize with local filtering
    const [localPages, setLocalPages] = useState(1);
    const [localPage, setLocalPage] = useState(1);

    // Mobile View Toggle
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    // Fetch the WHOLE matching subset natively to allow proper cross-page client filtering computation
    const queryParams = { 
        keyword: keyword || '', 
        fetchAll: 'true' 
    };

    const { data, isLoading, error } = useGetProductsQuery(queryParams);
    const { data: dynamicCategories, isLoading: loadingCategories } = useGetProductsCategoriesQuery();
    const categoriesList = ['All', ...(dynamicCategories || [])];

    // Client-side filtering pipeline with strict Native Pagination (Limit = 9)
    useEffect(() => {
        if (data && data.products) {
            let tempProducts = [...data.products];

            // 1. Filter by Category
            if (category && category !== 'All') {
                tempProducts = tempProducts.filter(p => p.category === category);
            }

            // 2. Filter by Price
            if (maxPrice) {
                tempProducts = tempProducts.filter(p => p.price <= Number(maxPrice));
            }

            // 3. Filter by Rating
            if (rating !== '') {
                tempProducts = tempProducts.filter(p => p.rating >= Number(rating));
            }

            // 4. Sorting logic applied AFTER filtering
            if (sortOrder === 'lowest') {
                tempProducts.sort((a, b) => a.price - b.price);
            } else if (sortOrder === 'highest') {
                tempProducts.sort((a, b) => b.price - a.price);
            } else if (sortOrder === 'toprated') {
                tempProducts.sort((a, b) => b.rating - a.rating);
            } else if (sortOrder === 'latest') {
                tempProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            }

            // 5. Harmonize with Pagination limits strictly locally (Limit = 9)
            const limit = 9;
            const currentPage = Number(pageNumber) || 1;
            const skip = limit * (currentPage - 1);
            
            // Total computed pages against the highly filtered subset dynamically dictates navigation
            const computedPages = Math.ceil(tempProducts.length / limit);
            
            // Generate grid elements ensuring EXACTLY 3 objects per row over 3 rows.
            const paginatedProducts = tempProducts.slice(skip, skip + limit);

            setFilteredProducts(paginatedProducts);
            setLocalPages(computedPages);
            setLocalPage(currentPage);
        }
    }, [data, category, maxPrice, rating, sortOrder, pageNumber]);

    const clearFilters = () => {
        setCategory('All');
        setMaxPrice(100000);
        setRating('');
        setSortOrder('latest');
    };

    const hasActiveFilters = category !== 'All' || maxPrice < 100000 || rating !== '';

    // Extracted Filter Engine JSX mapped directly over both Responsive Views
    const filterFormContent = (
        <Form>
            <div className="mb-4">
                <h6 className="fw-bold mb-3 text-dark">Category</h6>
                {loadingCategories ? (
                    <div className="text-muted small">Loading...</div>
                ) : (
                    <div className="d-flex flex-column gap-2">
                        {categoriesList.map((c) => (
                            <Form.Check 
                                key={c}
                                type="radio"
                                id={`category-${c}`}
                                label={c}
                                name="categoryGroup"
                                checked={category === c}
                                onChange={() => setCategory(c)}
                                className="text-secondary cursor-pointer"
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className="mb-4">
                <div className="d-flex justify-content-between">
                    <h6 className="fw-bold mb-3 text-dark">Price Range</h6>
                    <span className="fw-bold text-primary small">Up to ₹{maxPrice}</span>
                </div>
                <Form.Range 
                    min="0" 
                    max="100000" 
                    step="1000" 
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                />
                <div className="d-flex justify-content-between text-muted small mt-1">
                    <span>₹0</span>
                    <span>₹1,00,000+</span>
                </div>
            </div>

            <div className="mb-4">
                <h6 className="fw-bold mb-3 text-dark">Customer Rating</h6>
                <div className="d-flex flex-column gap-2">
                    <Form.Check 
                        type="radio" label="Any Rating" name="ratingGroup"
                        checked={rating === ''}
                        onChange={() => setRating('')}
                    />
                    <Form.Check 
                        type="radio" label="4★ & Above" name="ratingGroup"
                        checked={rating === '4'}
                        onChange={() => setRating('4')}
                    />
                    <Form.Check 
                        type="radio" label="3★ & Above" name="ratingGroup"
                        checked={rating === '3'}
                        onChange={() => setRating('3')}
                    />
                </div>
            </div>
        </Form>
    );

    return (
        <>
            {keyword && (
                <Link to="/" className="btn btn-outline-dark mb-4 fw-bold">← Back to Store</Link>
            )}

            {/* OFF-CANVAS MOBILE FILTER */}
            <Offcanvas 
                show={showMobileFilters} 
                onHide={() => setShowMobileFilters(false)} 
                placement="bottom"
                className="mobile-filter-canvas bg-white"
            >
                <Offcanvas.Header closeButton className="border-bottom">
                    <Offcanvas.Title className="fw-bold d-flex align-items-center gap-2 text-dark">
                        <FaFilter className="text-secondary" /> Filters
                    </Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body className="pb-5">
                    {filterFormContent}
                </Offcanvas.Body>
                
                {/* Mobile Sticky Footer Buttons */}
                <div className="offcanvas-footer p-3 bg-white border-top d-flex gap-2 position-sticky bottom-0 z-3">
                    <Button variant="outline-danger" className="w-50 rounded-pill fw-bold border-2" onClick={() => { clearFilters(); setShowMobileFilters(false); }}>
                        Clear All
                    </Button>
                    <Button variant="primary" className="w-50 rounded-pill fw-bold text-white shadow-sm" onClick={() => setShowMobileFilters(false)}>
                        Apply Filters
                    </Button>
                </div>
            </Offcanvas>

            <Row>
                {/* FILTER SIDEBAR (DESKTOP) */}
                <Col md={3} lg={3} className="mb-4 d-none d-md-block">
                    <Card className="shadow-sm border-0 rounded-4 sticky-top product-card p-2" style={{ top: '80px', zIndex: 10 }}>
                        <Card.Header className="bg-white border-bottom-0 pt-3 pb-0 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold d-flex align-items-center gap-2 m-0 text-dark">
                                <FaFilter className="text-secondary" /> Filters
                            </h5>
                        </Card.Header>
                        <Card.Body>
                            {filterFormContent}
                        </Card.Body>
                    </Card>
                </Col>

                {/* PRODUCT GRID */}
                <Col md={9} lg={9}>
                    <div className="d-flex flex-column mb-4 gap-3">
                        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                            <h2 className="fw-bold m-0 text-dark">
                                {keyword ? `Search Results for "${keyword}"` : 'Shop Products'}
                            </h2>
                            
                            <div className="d-flex align-items-center gap-2 bg-white px-3 py-2 rounded-pill shadow-sm border ms-md-auto">
                                <FaSortAmountDown className="text-secondary" />
                                <span className="fw-bold text-secondary text-nowrap">Sort By:</span>
                                <Form.Select 
                                    size="sm" 
                                    value={sortOrder} 
                                    onChange={(e) => setSortOrder(e.target.value)}
                                    className="border-0 bg-transparent fw-bold text-dark shadow-none cursor-pointer p-0 ps-1 pe-3"
                                    style={{ width: 'auto', outline: 'none', boxShadow: 'none' }}
                                >
                                    <option value="latest">Latest Arrivals</option>
                                    <option value="lowest">Price: Low to High</option>
                                    <option value="highest">Price: High to Low</option>
                                    <option value="toprated">Top Rated</option>
                                </Form.Select>
                            </div>
                        </div>

                        {/* Mobile 'Open Filter' Trigger Button */}
                        <div className="d-md-none w-100 my-2">
                            <Button 
                                variant="dark" 
                                className="w-100 fw-bold py-2 rounded-pill shadow-sm d-flex justify-content-center align-items-center gap-2"
                                onClick={() => setShowMobileFilters(true)}
                            >
                                <FaFilter /> Show Filters
                            </Button>
                        </div>

                        {/* FILTER CHIPS */}
                        {hasActiveFilters && (
                            <div className="d-flex flex-wrap gap-2 align-items-center mt-2 p-3 bg-white rounded-4 shadow-sm border">
                                <span className="text-dark fw-bold me-2">Active Filters:</span>
                                
                                {category !== 'All' && (
                                    <Badge bg="light" text="dark" className="p-2 border d-flex align-items-center gap-2 rounded-pill shadow-sm hover-badge">
                                        <span className="text-secondary fw-normal">Category:</span> {category}
                                        <FaTimes className="text-danger" style={{ cursor: 'pointer' }} onClick={() => setCategory('All')} />
                                    </Badge>
                                )}
                                
                                {maxPrice < 100000 && (
                                    <Badge bg="light" text="dark" className="p-2 border d-flex align-items-center gap-2 rounded-pill shadow-sm hover-badge">
                                        <span className="text-secondary fw-normal">Max Price:</span> ₹{maxPrice}
                                        <FaTimes className="text-danger" style={{ cursor: 'pointer' }} onClick={() => setMaxPrice(100000)} />
                                    </Badge>
                                )}
                                
                                {rating !== '' && (
                                    <Badge bg="light" text="dark" className="p-2 border d-flex align-items-center gap-2 rounded-pill shadow-sm hover-badge">
                                        <span className="text-secondary fw-normal">Rating:</span> {rating}★ & Up
                                        <FaTimes className="text-danger" style={{ cursor: 'pointer' }} onClick={() => setRating('')} />
                                    </Badge>
                                )}

                                <span 
                                    className="text-primary fw-bold ms-auto small text-decoration-underline cursor-pointer" 
                                    style={{ cursor: 'pointer' }}
                                    onClick={clearFilters}
                                >
                                    Clear All
                                </span>
                            </div>
                        )}
                    </div>

                    {isLoading ? (
                        <Row>
                            {[...Array(9)].map((_, i) => (
                                <Col key={i} sm={12} md={6} lg={4} xl={4}>
                                    <div className="bg-light p-3 my-3 rounded-4 shadow-sm border-0" style={{ height: '350px' }}>
                                        <div className="bg-secondary opacity-25 h-50 mb-3 rounded"></div>
                                        <div className="bg-secondary opacity-25 h-10 mb-2 w-75 rounded"></div>
                                        <div className="bg-secondary opacity-25 h-10 mb-2 w-50 rounded"></div>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    ) : error ? (
                        <div className="alert alert-danger shadow-sm border-0 rounded-4">
                            {error?.data?.message || 'Error occurred fetching products!'}
                        </div>
                    ) : (
                        <>
                            {filteredProducts.length === 0 ? (
                                <div className="alert bg-light shadow-sm rounded-4 mt-4 text-center fw-bold text-dark p-5 border">
                                    No Products Found Matching Your Criteria
                                    <div className="mt-3">
                                        <Button variant="dark" className="rounded-pill px-4" onClick={clearFilters}>
                                            Reset Filters
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <Row className="g-4">
                                    {filteredProducts.map((product) => (
                                        <Col key={product._id} sm={12} md={6} lg={4} xl={4}>
                                            <Product product={product} />
                                        </Col>
                                    ))}
                                </Row>
                            )}
                            
                            {localPages > 1 && (
                                <div className="mt-5 d-flex justify-content-center">
                                    <Paginate 
                                        pages={localPages} 
                                        page={localPage} 
                                        keyword={keyword ? keyword : ''} 
                                    />
                                </div>
                            )}
                        </>
                    )}
                </Col>
            </Row>
        </>
    );
};

export default HomeScreen;
