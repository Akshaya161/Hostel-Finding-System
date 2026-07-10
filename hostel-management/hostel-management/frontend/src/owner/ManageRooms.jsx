import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaPlus, FaTrash, FaToggleOn, FaToggleOff } from 'react-icons/fa';
import hostelService from '../services/hostelService';

const ManageRooms = () => {
  const { hostelId } = useParams();
  const navigate = useNavigate();
  const [hostel, setHostel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    roomNumber: '',
    type: 'single',
    price: '',
    capacity: '1',
  });

  useEffect(() => {
    fetchData();
  }, [hostelId]);

  const fetchData = async () => {
    try {
      const [hostelRes, roomsRes] = await Promise.all([
        hostelService.getHostelById(hostelId),
        hostelService.getRoomsByHostel(hostelId),
      ]);
      setHostel(hostelRes.data);
      setRooms(roomsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();
    try {
      await hostelService.createRoom({
        ...formData,
        hostel: hostelId,
        price: Number(formData.price),
        capacity: Number(formData.capacity),
      });
      alert('Room added successfully');
      setShowAddModal(false);
      setFormData({ roomNumber: '', type: 'single', price: '', capacity: '1' });
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add room');
    }
  };

  const handleToggleAvailability = async (id) => {
    try {
      await hostelService.toggleRoomAvailability(id);
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to toggle availability');
    }
  };

  const handleDeleteRoom = async (id) => {
    if (!window.confirm('Are you sure you want to delete this room?')) return;
    try {
      await hostelService.deleteRoom(id);
      alert('Room deleted successfully');
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete room');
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
          <button onClick={() => navigate('/owner/manage-hostels')} className="text-primary mb-2">
            ← Back to Hostels
          </button>
          <h1 className="text-2xl font-bold">{hostel?.name}</h1>
          <p className="text-gray-600">Manage Rooms</p>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Rooms ({rooms.length})</h2>
          <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center space-x-2">
            <FaPlus />
            <span>Add Room</span>
          </button>
        </div>

        {rooms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room._id} className="card">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg">Room {room.roomNumber}</h3>
                    <p className="text-sm text-gray-600 capitalize">{room.type}</p>
                  </div>
                  <span className={`badge ${room.isAvailable ? 'badge-success' : 'badge-danger'}`}>
                    {room.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </div>

                <div className="space-y-1 mb-3 text-sm">
                  <p>Price: ₹{room.price}/month</p>
                  <p>Capacity: {room.capacity}</p>
                  <p>Occupied: {room.occupied}/{room.capacity}</p>
                </div>

                <div className="flex space-x-2 pt-3 border-t">
                  <button
                    onClick={() => handleToggleAvailability(room._id)}
                    className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-1"
                  >
                    {room.isAvailable ? <FaToggleOff /> : <FaToggleOn />}
                    <span>{room.isAvailable ? 'Disable' : 'Enable'}</span>
                  </button>
                  <button onClick={() => handleDeleteRoom(room._id)} className="btn-danger text-sm">
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-600 mb-4">No rooms added yet</p>
            <button onClick={() => setShowAddModal(true)} className="btn-primary">
              Add First Room
            </button>
          </div>
        )}
      </div>

      {/* Add Room Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Add New Room</h3>
            <form onSubmit={handleAddRoom} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Room Number *</label>
                <input
                  type="text"
                  value={formData.roomNumber}
                  onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Room Type *</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="input-field"
                >
                  <option value="single">Single</option>
                  <option value="double">Double</option>
                  <option value="triple">Triple</option>
                  <option value="shared">Shared</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Price (₹/month) *</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="input-field"
                  required
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Capacity *</label>
                <input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  className="input-field"
                  required
                  min="1"
                />
              </div>

              <div className="flex space-x-2">
                <button type="submit" className="flex-1 btn-primary">
                  Add Room
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRooms;
