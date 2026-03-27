import { Pagination } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

const Paginate = ({ pages, page, isAdmin = false, keyword = '' }) => {
    const { search } = useLocation();
    
    // We already have '?xyz=abc' in search, but we need to remove the previous pageNumber constraint
    const queryParams = new URLSearchParams(search);
    queryParams.delete('pageNumber');
    const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';

    return (
        pages > 1 && (
            <Pagination className="justify-content-center my-4 custom-pagination">
                {/* Custom styling inline or via index.css */}
                <style>
                    {`
                    .custom-pagination .page-link {
                        color: #4f46e5;
                        border-radius: 4px;
                        margin: 0 4px;
                        border: 1px solid #dee2e6;
                        box-shadow: 0 1px 2px rgba(0,0,0,0.05);
                        font-weight: 600;
                    }
                    .custom-pagination .page-item.active .page-link {
                        background-color: #4f46e5;
                        border-color: #4f46e5;
                        color: white;
                    }
                    .custom-pagination .page-link:hover {
                        background-color: #e0e7ff;
                        color: #3730a3;
                    }
                    `}
                </style>
                {[...Array(pages).keys()].map((x) => (
                    <li key={x + 1} className={`page-item ${x + 1 === page ? 'active' : ''}`}>
                        <Link 
                            className="page-link"
                            to={
                                !isAdmin
                                    ? keyword 
                                        ? `/search/${keyword}/page/${x + 1}${queryString}`
                                        : `/page/${x + 1}${queryString}`
                                    : `/admin/productlist/${x + 1}`
                            }
                        >
                            {x + 1}
                        </Link>
                    </li>
                ))}
            </Pagination>
        )
    );
};

export default Paginate;
