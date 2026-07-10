import { useState, useEffect } from 'react';
import { FaCheck, FaTimes, FaEye } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import adminService from '../services/adminService';

const ManageHostels = () => {
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchHostels();
  }, [filter]);

  const fetchHostels = async () => {
    setLoading(true);
    try {
      const params = filter !== 'all' ? { isApproved: filter === 'approved' } : {};
      const response = await adminService.getAllHostels(params);
      setHostels(response.data || []);
    } catch (error) {
      console.error('Error fetching hostels:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await adminService.approveHostel(id);
      alert('Hostel approved successfully');
      fetchHostels();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to approve hostel');
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm('Are you sure you want to reject this hostel?')) return;
    try {
      await adminService.rejectHostel(id);
      alert('Hostel rejected');
      fetchHostels();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to reject hostel');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 py-8">
      <div className="container mx-auto px-4">
        <div className="card mb-6">
          <h1 className="text-2xl font-bold">Manage Hostels</h1>
          <p className="text-gray-600">Approve and manage all hostels</p>
        </div>

        <div className="card mb-6">
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              All Hostels
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-4 py-2 rounded ${filter === 'approved' ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              Approved
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded ${filter === 'pending' ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              Pending
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : hostels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hostels.map((hostel) => (
              <div key={hostel._id} className="card">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg">{hostel.name}</h3>
                  {hostel.isApproved ? (
                    <span className="badge badge-success">Approved</span>
                  ) : (
                    <span className="badge badge-warning">Pending</span>
                  )}
                </div>

                <p className="text-gray-600 text-sm mb-2">
                  {hostel.location?.city}, {hostel.location?.state}
                </p>

                <p className="text-gray-700 text-sm mb-2">
                  Owner: {hostel.owner?.name}
                </p>

                {hostel.priceRange && (
                  <p className="text-gray-700 mb-3">
                    ₹{hostel.priceRange.min} - ₹{hostel.priceRange.max}
                  </p>
                )}

                <div className="flex space-x-2 pt-3 border-t">
                  <Link
                    to={`/hostels/${hostel._id}`}
                    className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-1"
                  >
                    <FaEye />
                    <span>View</span>
                  </Link>
                  {!hostel.isApproved ? (
                    <>
                      <button
                        onClick={() => handleApprove(hostel._id)}
                        className="btn-success text-sm"
                        title="Approve"
                      >
                        <FaCheck />
                      </button>
                      <button
                        onClick={() => handleReject(hostel._id)}
                        className="btn-danger text-sm"
                        title="Reject"
                      >
                        <FaTimes />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleReject(hostel._id)}
                      className="btn-danger text-sm"
                      title="Revoke Approval"
                    >
                      <FaTimes />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-600">No hostels found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageHostels;
