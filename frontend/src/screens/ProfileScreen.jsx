import { useState, useEffect } from 'react';
import { Row, Col, Form, Button, Table, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useProfileMutation } from '../slices/usersApiSlice';
import { useGetMyOrdersQuery } from '../slices/ordersApiSlice';
import { setCredentials } from '../slices/authSlice';
import { formatINR } from '../utils/currencyUtils';
import { toast } from 'react-toastify';

const ProfileScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const dispatch = useDispatch();

    const { userInfo } = useSelector((state) => state.auth);
    const [updateProfile, { isLoading: loadingUpdateProfile }] = useProfileMutation();
    const { data: orders, isLoading: loadingOrders, error: errorOrders } = useGetMyOrdersQuery();

    useEffect(() => {
        if (userInfo) {
            setName(userInfo.name);
            setEmail(userInfo.email);
        }
    }, [userInfo, userInfo.name, userInfo.email]);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
        } else {
            try {
                const res = await updateProfile({ _id: userInfo._id, name, email, password }).unwrap();
                dispatch(setCredentials(res));
                toast.success('Profile Updated Successfully');
            } catch (err) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    return (
        <Row className="gy-4">
            <Col md={4} lg={3}>
                <Card className="shadow-sm border-0 rounded-4">
                    <Card.Header className="bg-white border-bottom-0 pt-4 pb-0">
                        <h3 className="fw-bold m-0">User Profile</h3>
                    </Card.Header>
                    <Card.Body>
                        <Form onSubmit={submitHandler}>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary fw-semibold">Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="bg-light border-0 shadow-sm px-3 py-2"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary fw-semibold">Email Address</Form.Label>
                                <Form.Control
                                    type="email"
                                    placeholder="Enter email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-light border-0 shadow-sm px-3 py-2"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label className="text-secondary fw-semibold">New Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Enter new password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-light border-0 shadow-sm px-3 py-2"
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label className="text-secondary fw-semibold">Confirm Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Confirm new password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="bg-light border-0 shadow-sm px-3 py-2"
                                />
                            </Form.Group>

                            <Button type="submit" variant="primary" disabled={loadingUpdateProfile} className="w-100 fw-bold rounded-pill shadow-sm py-2">
                                {loadingUpdateProfile ? 'Updating...' : 'Update Profile'}
                            </Button>
                        </Form>
                    </Card.Body>
                </Card>
            </Col>

            <Col md={8} lg={9}>
                <Card className="shadow-sm border-0 rounded-4 h-100">
                    <Card.Header className="bg-white border-bottom-0 pt-4 pb-0">
                        <h3 className="fw-bold m-0">Order History</h3>
                    </Card.Header>
                    <Card.Body>
                        {loadingOrders ? (
                            <div className="text-secondary">Loading your orders...</div>
                        ) : errorOrders ? (
                            <div className="alert alert-danger shadow-sm border-0">
                                {errorOrders?.data?.message || 'Error fetching orders'}
                            </div>
                        ) : orders.length === 0 ? (
                            <div className="alert alert-info shadow-sm border-0">
                                You do not have any past orders. Start shopping today!
                            </div>
                        ) : (
                            <div className="table-responsive rounded shadow-sm">
                                <Table hover className="table-sm m-0 border-0">
                                    <thead className="bg-light text-secondary">
                                        <tr>
                                            <th className="py-3 px-3 fw-bold border-0">ORDER ID</th>
                                            <th className="py-3 px-3 fw-bold border-0">DATE</th>
                                            <th className="py-3 px-3 text-end fw-bold border-0">TOTAL</th>
                                            <th className="py-3 px-3 text-center fw-bold border-0">PAID</th>
                                            <th className="py-3 px-3 text-center fw-bold border-0">STATUS</th>
                                            <th className="py-3 px-3 border-0"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="border-top-0">
                                        {orders.map((order) => (
                                            <tr key={order._id} className="align-middle">
                                                <td className="px-3 py-3 fw-medium text-dark">{order._id.substring(18, 24).toUpperCase()}</td>
                                                <td className="px-3 py-3 text-secondary">{order.createdAt.substring(0, 10)}</td>
                                                <td className="px-3 py-3 text-end fw-bold text-dark">{formatINR(order.totalPrice)}</td>
                                                <td className="px-3 py-3 text-center">
                                                    {order.isPaid ? (
                                                        <span className="badge bg-success bg-opacity-10 text-success px-2 py-1 rounded">
                                                            {order.paidAt.substring(0, 10)}
                                                        </span>
                                                    ) : (
                                                        <FaTimes className="text-danger" />
                                                    )}
                                                </td>
                                                <td className="px-3 py-3 text-center">
                                                    {order.isDelivered ? (
                                                        <span className="badge bg-success bg-opacity-10 text-success px-2 py-1 rounded">
                                                            Delivered
                                                        </span>
                                                    ) : (
                                                        <span className="badge bg-warning bg-opacity-10 text-warning px-2 py-1 rounded">
                                                            {order.trackingStatus}
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-3 py-3 text-end">
                                                    <Link className="btn btn-sm btn-outline-primary rounded-pill fw-bold px-3" to={`/order/${order._id}`}>
                                                        View Details
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </div>
                        )}
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    );
};

export default ProfileScreen;
