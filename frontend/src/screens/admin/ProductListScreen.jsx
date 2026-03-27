import { Table, Button, Row, Col } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import { useGetProductsQuery } from '../../slices/productsApiSlice';
import { formatINR } from '../../utils/currencyUtils';
import Paginate from '../../components/Paginate';

const ProductListScreen = () => {
    const { pageNumber } = useParams();
    const { data, isLoading, error } = useGetProductsQuery({ keyword: '', pageNumber: pageNumber || 1 });

    const deleteHandler = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            alert('Mock Delete Action Triggered!');
        }
    };

    const createProductHandler = () => {
        if (window.confirm('Create a new mock product?')) {
            alert('Mock Create Action Triggered!');
        }
    };

    return (
        <>
            <Row className="align-items-center mb-4">
                <Col>
                    <h1 className="fw-bold fs-3 m-0">System Products</h1>
                </Col>
                <Col className="text-end">
                    <Button className="fw-bold shadow-sm" variant="primary" onClick={createProductHandler}>
                        <FaEdit className="mb-1 me-2" />
                        Create Product
                    </Button>
                </Col>
            </Row>

            {isLoading ? (
                <div className="text-secondary">Loading products...</div>
            ) : error ? (
                <div className="alert alert-danger">
                    {error?.data?.message || 'Error fetching products'}
                </div>
            ) : (
                <>
                    {data.products && data.products.length === 0 ? (
                        <div className="alert alert-info shadow-sm rounded-3 mt-4 text-center fw-bold text-secondary p-5">
                            No Products Found in System
                        </div>
                    ) : (
                        <div className="table-responsive shadow-sm rounded border-0 mb-3">
                            <Table striped hover responsive className="table-sm m-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="p-3">ID</th>
                                        <th className="p-3">NAME</th>
                                        <th className="p-3 text-end">PRICE</th>
                                        <th className="p-3">CATEGORY</th>
                                        <th className="p-3">BRAND</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.products.map((product) => (
                                        <tr key={product._id} className="align-middle">
                                            <td className="p-3 fw-medium text-secondary">{product._id.substring(0, 10)}...</td>
                                            <td className="p-3">{product.name}</td>
                                            <td className="p-3 text-end fw-semibold text-success">{formatINR(product.price)}</td>
                                            <td className="p-3">{product.category}</td>
                                            <td className="p-3">{product.brand}</td>
                                            <td className="p-3 text-end">
                                                <Button variant="light" className="btn-sm me-2 shadow-sm border border-secondary" onClick={() => alert('Mock Edit Action!')}>
                                                    <FaEdit />
                                                </Button>
                                                <Button variant="outline-danger" className="btn-sm shadow-sm" onClick={() => deleteHandler(product._id)}>
                                                    <FaTrash />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    )}
                    
                    {data.pages > 1 && (
                        <Paginate pages={data.pages} page={data.page} isAdmin={true} />
                    )}
                </>
            )}
        </>
    );
};

export default ProductListScreen;
