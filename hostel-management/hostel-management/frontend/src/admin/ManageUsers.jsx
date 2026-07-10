import { useState, useEffect } from 'react';
import { FaCheck, FaBan, FaTrash, FaUser, FaUserTie } from 'react-icons/fa';
import adminService from '../services/adminService';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, [filter]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter === 'pending') {
        params.role = 'owner';
        params.isApproved = false;
      } else if (filter !== 'all') {
        params.role = filter;
      }
      const response = await adminService.getAllUsers(params);
      setUsers(response.data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await adminService.approveOwner(id);
      alert('Owner approved successfully');
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to approve owner');
    }
  };

  const handleBlock = async (id) => {
    if (!window.confirm('Are you sure you want to block this user?')) return;
    try {
      await adminService.blockUser(id);
      alert('User blocked successfully');
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to block user');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;
    try {
      await adminService.deleteUser(id);
      alert('User deleted successfully');
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete user');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 py-8">
      <div className="container mx-auto px-4">
        <div className="card mb-6">
          <h1 className="text-2xl font-bold">Manage Users</h1>
          <p className="text-gray-600">View and manage all system users</p>
        </div>

        <div className="card mb-6">
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              All Users
            </button>
            <button
              onClick={() => setFilter('user')}
              className={`px-4 py-2 rounded ${filter === 'user' ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              Students
            </button>
            <button
              onClick={() => setFilter('owner')}
              className={`px-4 py-2 rounded ${filter === 'owner' ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              Owners
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded ${filter === 'pending' ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              Pending Approval
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : users.length > 0 ? (
          <div className="card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">User</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Role</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Joined</th>
                  <th className="text-right py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        {user.role === 'owner' ? <FaUserTie className="text-primary" /> : <FaUser className="text-gray-400" />}
                        <span className="font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{user.email}</td>
                    <td className="py-3 px-4">
                      <span className="badge badge-info capitalize">{user.role}</span>
                    </td>
                    <td className="py-3 px-4">
                      {user.isApproved ? (
                        <span className="badge badge-success">Active</span>
                      ) : (
                        <span className="badge badge-warning">Pending</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-gray-600 text-sm">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex justify-end space-x-2">
                        {user.role === 'owner' && !user.isApproved && (
                          <button
                            onClick={() => handleApprove(user._id)}
                            className="text-green-600 hover:text-green-700"
                            title="Approve"
                          >
                            <FaCheck />
                          </button>
                        )}
                        {user.role !== 'admin' && (
                          <>
                            <button
                              onClick={() => handleBlock(user._id)}
                              className="text-orange-600 hover:text-orange-700"
                              title="Block"
                            >
                              <FaBan />
                            </button>
                            <button
                              onClick={() => handleDelete(user._id)}
                              className="text-red-600 hover:text-red-700"
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-600">No users found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
