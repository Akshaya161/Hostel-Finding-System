import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaUsers, FaBuilding, FaCalendar, FaChartBar } from 'react-icons/fa';
import adminService from '../services/adminService';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminService.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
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
          <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600">System Overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="card">
            <FaUsers className="text-4xl text-primary mb-2" />
            <h3 className="text-2xl font-bold">{stats?.users?.total || 0}</h3>
            <p className="text-gray-600">Total Users</p>
            {stats?.users?.pendingOwners > 0 && (
              <p className="text-sm text-orange-600 mt-1">
                {stats.users.pendingOwners} pending approval
              </p>
            )}
          </div>

          <div className="card">
            <FaBuilding className="text-4xl text-secondary mb-2" />
            <h3 className="text-2xl font-bold">{stats?.hostels?.total || 0}</h3>
            <p className="text-gray-600">Total Hostels</p>
            {stats?.hostels?.pending > 0 && (
              <p className="text-sm text-orange-600 mt-1">
                {stats.hostels.pending} pending approval
              </p>
            )}
          </div>

          <div className="card">
            <FaCalendar className="text-4xl text-purple-500 mb-2" />
            <h3 className="text-2xl font-bold">{stats?.bookings?.total || 0}</h3>
            <p className="text-gray-600">Total Bookings</p>
          </div>

          <div className="card">
            <FaChartBar className="text-4xl text-orange-500 mb-2" />
            <h3 className="text-2xl font-bold">₹{stats?.revenue?.total || 0}</h3>
            <p className="text-gray-600">Total Revenue</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/admin/users" className="card hover:shadow-lg transition text-center">
            <FaUsers className="text-5xl text-primary mx-auto mb-3" />
            <h3 className="font-bold text-lg">Manage Users</h3>
            <p className="text-gray-600 text-sm">View and manage all users</p>
          </Link>

          <Link to="/admin/hostels" className="card hover:shadow-lg transition text-center">
            <FaBuilding className="text-5xl text-secondary mx-auto mb-3" />
            <h3 className="font-bold text-lg">Manage Hostels</h3>
            <p className="text-gray-600 text-sm">Approve and manage hostels</p>
          </Link>

          <Link to="/admin/stats" className="card hover:shadow-lg transition text-center">
            <FaChartBar className="text-5xl text-purple-500 mx-auto mb-3" />
            <h3 className="font-bold text-lg">View Statistics</h3>
            <p className="text-gray-600 text-sm">Detailed system analytics</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
