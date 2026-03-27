import { Table, Button } from 'react-bootstrap';
import { FaTrash, FaEdit, FaCheck, FaTimes } from 'react-icons/fa';
import { useGetUsersQuery } from '../../slices/usersApiSlice';

const UserListScreen = () => {
    const { data: users, isLoading, error } = useGetUsersQuery ? useGetUsersQuery() : { data: [], isLoading: false, error: null };

    const deleteHandler = (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            alert('Mock User Delete Triggered!');
        }
    };

    return (
        <>
            <h1 className="fw-bold mb-4 fs-3">System Users</h1>
            {isLoading ? (
                <div className="text-secondary">Loading users...</div>
            ) : error ? (
                <div className="alert alert-danger">
                    {error?.data?.message || 'Error fetching users'}
                </div>
            ) : (
                <div className="table-responsive shadow-sm rounded border-0">
                    <Table striped hover responsive className="table-sm m-0">
                        <thead className="bg-light">
                            <tr>
                                <th className="p-3">ID</th>
                                <th className="p-3">NAME</th>
                                <th className="p-3">EMAIL</th>
                                <th className="p-3 text-center">ADMIN</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {users?.map((user) => (
                                <tr key={user._id} className="align-middle">
                                    <td className="p-3 fw-medium text-secondary">{user._id.substring(0, 10)}...</td>
                                    <td className="p-3 fw-medium">{user.name}</td>
                                    <td className="p-3"><a href={`mailto:${user.email}`} className="text-decoration-none">{user.email}</a></td>
                                    <td className="p-3 text-center">
                                        {user.isAdmin ? (
                                            <FaCheck className="text-success" />
                                        ) : (
                                            <FaTimes className="text-danger" />
                                        )}
                                    </td>
                                    <td className="p-3 text-end">
                                        <Button variant="light" className="btn-sm border border-secondary shadow-sm me-2" onClick={() => alert('Mock Edit User!')}>
                                            <FaEdit />
                                        </Button>
                                        <Button variant="outline-danger" className="btn-sm shadow-sm" onClick={() => deleteHandler(user._id)}>
                                            <FaTrash />
                                        </Button>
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

export default UserListScreen;
