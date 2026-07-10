import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaDoorOpen, FaCheckCircle, FaClock } from 'react-icons/fa';
import hostelService from '../services/hostelService';

const ManageHostels = () => {
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHostels();
  }, []);

  const fetchHostels = async () => {
    try {
      const response = await hostelService.getOwnerHostels();
      setHostels(response.data || []);
    } catch (error) {
      console.error('Error fetching hostels:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hostel?')) return;

    try {
      await hostelService.deleteHostel(id);
      alert('Hostel deleted successfully');
      fetchHostels();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete hostel');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Manage Hostels</h1>
          <Link to="/owner/add-hostel" className="btn-primary">
            Add New Hostel
          </Link>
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
                    <span className="badge badge-success flex items-center space-x-1">
                      <FaCheckCircle />
                      <span>Approved</span>
                    </span>
                  ) : (
                    <span className="badge badge-warning flex items-center space-x-1">
                      <FaClock />
                      <span>Pending</span>
                    </span>
                  )}
                </div>

                <p className="text-gray-600 text-sm mb-2">
                  {hostel.location?.city}, {hostel.location?.state}
                </p>

                {hostel.priceRange && (
                  <p className="text-gray-700 mb-3">
                    ₹{hostel.priceRange.min} - ₹{hostel.priceRange.max}
                  </p>
                )}

                <div className="flex space-x-2 pt-3 border-t">
                  <Link
                    to={`/owner/manage-rooms/${hostel._id}`}
                    className="flex-1 btn-primary text-sm flex items-center justify-center space-x-1"
                  >
                    <FaDoorOpen />
                    <span>Rooms</span>
                  </Link>
                  <button
                    onClick={() => handleDelete(hostel._id)}
                    className="btn-danger text-sm"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-600 mb-4">No hostels found</p>
            <Link to="/owner/add-hostel" className="btn-primary">
              Add Your First Hostel
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageHostels;
