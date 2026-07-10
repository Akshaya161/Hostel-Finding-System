import api from './api';

const adminService = {
  // Users
  getAllUsers: async (params = {}) => {
    const response = await api.get('/admin/users', { params });
    return response.data;
  },

  approveOwner: async (id) => {
    const response = await api.put(`/admin/users/${id}/approve`);
    return response.data;
  },

  blockUser: async (id) => {
    const response = await api.put(`/admin/users/${id}/block`);
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  // Hostels
  getAllHostels: async (params = {}) => {
    const response = await api.get('/admin/hostels', { params });
    return response.data;
  },

  approveHostel: async (id) => {
    const response = await api.put(`/admin/hostels/${id}/approve`);
    return response.data;
  },

  rejectHostel: async (id) => {
    const response = await api.put(`/admin/hostels/${id}/reject`);
    return response.data;
  },

  // Bookings
  getAllBookings: async (params = {}) => {
    const response = await api.get('/admin/bookings', { params });
    return response.data;
  },

  // Statistics
  getStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },
};

export default adminService;
