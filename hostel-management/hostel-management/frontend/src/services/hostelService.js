import api from './api';

const hostelService = {
  getAllHostels: async (params = {}) => {
    const response = await api.get('/hostels', { params });
    return response.data;
  },

  getHostelById: async (id) => {
    const response = await api.get(`/hostels/${id}`);
    return response.data;
  },

  createHostel: async (hostelData) => {
    const response = await api.post('/hostels', hostelData);
    return response.data;
  },

  updateHostel: async (id, hostelData) => {
    const response = await api.put(`/hostels/${id}`, hostelData);
    return response.data;
  },

  deleteHostel: async (id) => {
    const response = await api.delete(`/hostels/${id}`);
    return response.data;
  },

  getOwnerHostels: async () => {
    const response = await api.get('/hostels/my-hostels');
    return response.data;
  },

  // Rooms
  getRoomsByHostel: async (hostelId) => {
    const response = await api.get(`/rooms/hostel/${hostelId}`);
    return response.data;
  },

  createRoom: async (roomData) => {
    const response = await api.post('/rooms', roomData);
    return response.data;
  },

  updateRoom: async (id, roomData) => {
    const response = await api.put(`/rooms/${id}`, roomData);
    return response.data;
  },

  deleteRoom: async (id) => {
    const response = await api.delete(`/rooms/${id}`);
    return response.data;
  },

  toggleRoomAvailability: async (id) => {
    const response = await api.put(`/rooms/${id}/toggle`);
    return response.data;
  },
};

export default hostelService;
