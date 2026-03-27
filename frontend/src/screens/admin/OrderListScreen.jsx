import { Table, Button } from 'react-bootstrap';
import { FaTimes } from 'react-icons/fa';
import { useGetOrdersQuery } from '../../slices/ordersApiSlice';
import { Link } from 'react-router-dom';
import { formatINR } from '../../utils/currencyUtils';

const OrderListScreen = () => {
    const { data: orders, isLoading, error } = useGetOrdersQuery();

    return (
        <>
            <h1 className="fw-bold mb-4 fs-3">System Orders</h1>
            {isLoading ? (
                <div className="text-secondary">Loading orders...</div>
            ) : error ? (
                <div className="alert alert-danger">
                    {error?.data?.message || 'Error fetching orders'}
                </div>
            ) : (
                <div className="table-responsive shadow-sm rounded border-0">
                    <Table striped hover responsive className="table-sm m-0">
                        <thead className="bg-light">
                            <tr>
                                <th className="p-3">ID</th>
                                <th className="p-3">USER</th>
                                <th className="p-3">DATE</th>
                                <th className="p-3 text-end">TOTAL</th>
                                <th className="p-3 text-center">PAID</th>
                                <th className="p-3 text-center">DELIVERED</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id} className="align-middle">
                                    <td className="p-3 fw-medium">{order._id.substring(0, 10)}...</td>
                                    <td className="p-3">{order.user && order.user.name}</td>
                                    <td className="p-3">{order.createdAt.substring(0, 10)}</td>
                                    <td className="p-3 text-end fw-semibold text-success">{formatINR(order.totalPrice)}</td>
                                    <td className="p-3 text-center">
                                        {order.isPaid ? order.paidAt.substring(0, 10) : <FaTimes className="text-danger" />}
                                    </td>
                                    <td className="p-3 text-center">
                                        {order.isDelivered ? order.deliveredAt.substring(0, 10) : <FaTimes className="text-danger" />}
                                    </td>
                                    <td className="p-3 text-center">
                                        <Link className="btn btn-sm btn-outline-dark fw-bold" to={`/order/${order._id}`}>
                                            Details
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            )}
        </>
    );
};

export default OrderListScreen;
