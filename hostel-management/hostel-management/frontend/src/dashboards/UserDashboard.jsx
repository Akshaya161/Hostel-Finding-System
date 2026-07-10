import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaCalendar, FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import bookingService from '../services/bookingService';

const UserDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchBookings();
  }, [filter]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await bookingService.getUserBookings(params);
      setBookings(response.data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      await bookingService.cancelBooking(id);
      alert('Booking cancelled successfully');
      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge-warning',
      accepted: 'badge-success',
      rejected: 'badge-danger',
      cancelled: 'badge-danger',
    };
    return `badge ${badges[status] || 'badge-info'}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="card mb-6">
          <div className="flex items-center space-x-4">
            <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl">
              <FaUser />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Welcome, {user?.name}!</h1>
              <p className="text-gray-600">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Link to="/hostels" className="card hover:shadow-lg transition-shadow text-center">
            <div className="text-4xl mb-2">🏠</div>
            <h3 className="font-bold text-lg">Search Hostels</h3>
            <p className="text-gray-600 text-sm">Find your perfect accommodation</p>
          </Link>
          <div className="card text-center">
            <div className="text-4xl mb-2">📋</div>
            <h3 className="font-bold text-lg">{bookings.length}</h3>
            <p className="text-gray-600 text-sm">Total Bookings</p>
          </div>
          <div className="card text-center">
            <div className="text-4xl mb-2">✅</div>
            <h3 className="font-bold text-lg">
              {bookings.filter((b) => b.status === 'accepted').length}
            </h3>
            <p className="text-gray-600 text-sm">Confirmed Bookings</p>
          </div>
        </div>

        {/* Bookings */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">My Bookings</h2>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="input-field w-auto"
            >
              <option value="all">All Bookings</option>
              <option value="pending">Pending</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking._id} className="border rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg">{booking.hostel?.name}</h3>
                      <div className="flex items-center text-gray-600 text-sm mt-1">
                        <FaMapMarkerAlt className="mr-1" />
                        <span>{booking.hostel?.location?.city}</span>
                      </div>
                    </div>
                    <span className={getStatusBadge(booking.status)}>
                      {booking.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-gray-600">Room:</span>
                      <span className="ml-2 font-semibold">
                        {booking.room?.roomNumber} ({booking.room?.type})
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Amount:</span>
                      <span className="ml-2 font-semibold">₹{booking.totalAmount}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Check-in:</span>
                      <span className="ml-2 font-semibold">
                        {new Date(booking.checkIn).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Booked on:</span>
                      <span className="ml-2 font-semibold">
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {booking.status === 'pending' && (
                    <button
                      onClick={() => handleCancelBooking(booking._id)}
                      className="btn-danger text-sm flex items-center space-x-1"
                    >
                      <FaTimes />
                      <span>Cancel Booking</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">No bookings found</p>
              <Link to="/hostels" className="btn-primary">
                Browse Hostels
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
