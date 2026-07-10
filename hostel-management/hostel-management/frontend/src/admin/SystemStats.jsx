import { useState, useEffect } from 'react';
import { FaUsers, FaBuilding, FaCalendar, FaRupeeSign, FaChartLine } from 'react-icons/fa';
import adminService from '../services/adminService';

const SystemStats = () => {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, bookingsRes] = await Promise.all([
        adminService.getStats(),
        adminService.getAllBookings(),
      ]);
      setStats(statsRes.data);
      setBookings(bookingsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 py-8">
      <div className="container mx-auto px-4">
        <div className="card mb-6">
          <h1 className="text-2xl font-bold flex items-center space-x-2">
            <FaChartLine />
            <span>System Statistics</span>
          </h1>
          <p className="text-gray-600">Comprehensive system analytics</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <FaUsers className="text-4xl mb-2 opacity-80" />
            <h3 className="text-3xl font-bold">{stats?.users?.total || 0}</h3>
            <p className="opacity-90">Total Users</p>
            <div className="mt-2 text-sm opacity-75">
              <p>Owners: {stats?.users?.owners || 0}</p>
              <p>Pending: {stats?.users?.pendingOwners || 0}</p>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <FaBuilding className="text-4xl mb-2 opacity-80" />
            <h3 className="text-3xl font-bold">{stats?.hostels?.total || 0}</h3>
            <p className="opacity-90">Total Hostels</p>
            <div className="mt-2 text-sm opacity-75">
              <p>Approved: {stats?.hostels?.approved || 0}</p>
              <p>Pending: {stats?.hostels?.pending || 0}</p>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <FaCalendar className="text-4xl mb-2 opacity-80" />
            <h3 className="text-3xl font-bold">{stats?.bookings?.total || 0}</h3>
            <p className="opacity-90">Total Bookings</p>
            <div className="mt-2 text-sm opacity-75">
              <p>Pending: {stats?.bookings?.pending || 0}</p>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <FaRupeeSign className="text-4xl mb-2 opacity-80" />
            <h3 className="text-3xl font-bold">₹{stats?.revenue?.total || 0}</h3>
            <p className="opacity-90">Total Revenue</p>
            <div className="mt-2 text-sm opacity-75">
              <p>From accepted bookings</p>
            </div>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Recent Bookings</h2>
          {bookings.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">User</th>
                    <th className="text-left py-3 px-4">Hostel</th>
                    <th className="text-left py-3 px-4">Room</th>
                    <th className="text-left py-3 px-4">Amount</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.slice(0, 10).map((booking) => (
                    <tr key={booking._id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{booking.user?.name}</td>
                      <td className="py-3 px-4">{booking.hostel?.name}</td>
                      <td className="py-3 px-4">{booking.room?.roomNumber}</td>
                      <td className="py-3 px-4">₹{booking.totalAmount}</td>
                      <td className="py-3 px-4">
                        <span className={`badge badge-${
                          booking.status === 'accepted' ? 'success' :
                          booking.status === 'pending' ? 'warning' : 'danger'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center text-gray-600 py-8">No bookings yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SystemStats;
