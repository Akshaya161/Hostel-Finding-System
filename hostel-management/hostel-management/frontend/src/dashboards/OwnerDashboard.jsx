import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBuilding, FaPlus, FaList, FaCalendar } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import hostelService from '../services/hostelService';
import bookingService from '../services/bookingService';

const OwnerDashboard = () => {
  const { user } = useAuth();
  const [hostels, setHostels] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [hostelsRes, bookingsRes] = await Promise.all([
        hostelService.getOwnerHostels(),
        bookingService.getOwnerBookings({ status: 'pending' }),
      ]);
      setHostels(hostelsRes.data || []);
      setBookings(bookingsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingAction = async (id, status) => {
    try {
      await bookingService.updateBookingStatus(id, status);
      alert(`Booking ${status} successfully`);
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Action failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 py-8">
      <div className="container mx-auto px-4">
        <div className="card mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Owner Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.name}!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Link to="/owner/add-hostel" className="card hover:shadow-lg transition text-center">
            <FaPlus className="text-4xl text-primary mx-auto mb-2" />
            <h3 className="font-bold">Add Hostel</h3>
          </Link>
          <Link to="/owner/manage-hostels" className="card hover:shadow-lg transition text-center">
            <FaList className="text-4xl text-secondary mx-auto mb-2" />
            <h3 className="font-bold">Manage Hostels</h3>
          </Link>
          <div className="card text-center">
            <FaBuilding className="text-4xl text-purple-500 mx-auto mb-2" />
            <h3 className="font-bold text-2xl">{hostels.length}</h3>
            <p className="text-gray-600 text-sm">Total Hostels</p>
          </div>
          <div className="card text-center">
            <FaCalendar className="text-4xl text-orange-500 mx-auto mb-2" />
            <h3 className="font-bold text-2xl">{bookings.length}</h3>
            <p className="text-gray-600 text-sm">Pending Requests</p>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Pending Booking Requests</h2>
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking._id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold">{booking.hostel?.name}</h3>
                      <p className="text-sm text-gray-600">
                        Guest: {booking.user?.name} ({booking.user?.email})
                      </p>
                      <p className="text-sm text-gray-600">
                        Room: {booking.room?.roomNumber} - ₹{booking.totalAmount}
                      </p>
                      <p className="text-sm text-gray-600">
                        Check-in: {new Date(booking.checkIn).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="badge badge-warning">Pending</span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleBookingAction(booking._id, 'accepted')}
                      className="btn-success text-sm"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleBookingAction(booking._id, 'rejected')}
                      className="btn-danger text-sm"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600 py-8">No pending requests</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
