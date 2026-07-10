import { FaRupeeSign, FaUsers, FaBed } from 'react-icons/fa';

const RoomCard = ({ room, onBook, showActions = true }) => {
  const getRoomTypeIcon = (type) => {
    switch (type) {
      case 'single':
        return '🛏️';
      case 'double':
        return '🛏️🛏️';
      case 'triple':
        return '🛏️🛏️🛏️';
      case 'shared':
        return '👥';
      default:
        return '🛏️';
    }
  };

  const getAvailabilityColor = () => {
    if (!room.isAvailable) return 'bg-red-100 text-red-800';
    const availableSpots = room.capacity - room.occupied;
    if (availableSpots <= 1) return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

  const availableSpots = room.capacity - room.occupied;

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800 flex items-center space-x-2">
            <span>{getRoomTypeIcon(room.type)}</span>
            <span>Room {room.roomNumber}</span>
          </h3>
          <p className="text-sm text-gray-600 capitalize mt-1">{room.type} Room</p>
        </div>
        <span className={`badge ${getAvailabilityColor()}`}>
          {room.isAvailable ? `${availableSpots} spots left` : 'Full'}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-700">
          <FaUsers className="mr-2 text-primary" />
          <span className="text-sm">
            Capacity: {room.occupied}/{room.capacity}
          </span>
        </div>
        <div className="flex items-center text-gray-700">
          <FaBed className="mr-2 text-primary" />
          <span className="text-sm capitalize">{room.type} occupancy</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div className="flex items-center text-primary font-bold text-xl">
          <FaRupeeSign />
          <span>{room.price}</span>
          <span className="text-sm text-gray-500 ml-2">/ month</span>
        </div>
        {showActions && room.isAvailable && onBook && (
          <button onClick={() => onBook(room)} className="btn-primary">
            Book Now
          </button>
        )}
      </div>
    </div>
  );
};

export default RoomCard;
