import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaStar, FaRupeeSign, FaUser } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import RoomCard from '../components/RoomCard';
import hostelService from '../services/hostelService';
import bookingService from '../services/bookingService';
import reviewService from '../services/reviewService';

const HostelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isUser } = useAuth();
  const [hostel, setHostel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
  });
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: '',
  });

  useEffect(() => {
    fetchHostelDetails();
    fetchRooms();
    fetchReviews();
  }, [id]);

  const fetchHostelDetails = async () => {
    try {
      const response = await hostelService.getHostelById(id);
      setHostel(response.data);
    } catch (error) {
      console.error('Error fetching hostel:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRooms = async () => {
    try {
      const response = await hostelService.getRoomsByHostel(id);
      setRooms(response.data || []);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await reviewService.getHostelReviews(id);
      setReviews(response.data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleBookRoom = (room) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedRoom(room);
    setShowBookingModal(true);
  };

  const submitBooking = async (e) => {
    e.preventDefault();
    try {
      await bookingService.createBooking({
        hostel: id,
        room: selectedRoom._id,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut,
        totalAmount: selectedRoom.price,
      });
      alert('Booking request sent successfully!');
      setShowBookingModal(false);
      navigate('/user/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Booking failed');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await reviewService.createReview({
        hostel: id,
        rating: reviewData.rating,
        comment: reviewData.comment,
      });
      alert('Review submitted successfully!');
      setShowReviewModal(false);
      fetchReviews();
      fetchHostelDetails();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!hostel) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center">
          <p className="text-gray-600">Hostel not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 py-8">
      <div className="container mx-auto px-4">
        {/* Hostel Header */}
        <div className="card mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{hostel.name}</h1>
              <div className="flex items-center text-gray-600 mb-2">
                <FaMapMarkerAlt className="mr-2" />
                <span>
                  {hostel.location?.address}, {hostel.location?.city}, {hostel.location?.state}
                </span>
              </div>
            </div>
            {hostel.rating > 0 && (
              <div className="flex items-center space-x-2 bg-yellow-50 px-4 py-2 rounded-lg">
                <FaStar className="text-yellow-500" />
                <span className="font-bold text-lg">{hostel.rating.toFixed(1)}</span>
                <span className="text-gray-600 text-sm">({hostel.totalReviews} reviews)</span>
              </div>
            )}
          </div>

          {hostel.description && (
            <p className="text-gray-700 mb-4">{hostel.description}</p>
          )}

          {/* Facilities */}
          {hostel.facilities && hostel.facilities.length > 0 && (
            <div className="mb-4">
              <h3 className="font-semibold mb-2">Facilities:</h3>
              <div className="flex flex-wrap gap-2">
                {hostel.facilities.map((facility, index) => (
                  <span key={index} className="badge badge-info">
                    {facility}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Owner Info */}
          {hostel.owner && (
            <div className="flex items-center text-gray-600 pt-4 border-t">
              <FaUser className="mr-2" />
              <span>Owner: {hostel.owner.name}</span>
            </div>
          )}
        </div>

        {/* Available Rooms */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Available Rooms</h2>
          {rooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map((room) => (
                <RoomCard
                  key={room._id}
                  room={room}
                  onBook={isUser ? handleBookRoom : null}
                  showActions={isUser}
                />
              ))}
            </div>
          ) : (
            <div className="card text-center">
              <p className="text-gray-600">No rooms available</p>
            </div>
          )}
        </div>

        {/* Reviews */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Reviews</h2>
            {isUser && (
              <button onClick={() => setShowReviewModal(true)} className="btn-primary">
                Write Review
              </button>
            )}
          </div>

          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review._id} className="card">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <FaUser className="text-gray-400" />
                      <span className="font-semibold">{review.user?.name}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FaStar className="text-yellow-500" />
                      <span className="font-semibold">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center">
              <p className="text-gray-600">No reviews yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Book Room {selectedRoom?.roomNumber}</h3>
            <form onSubmit={submitBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Check-in Date</label>
                <input
                  type="date"
                  value={bookingData.checkIn}
                  onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                  className="input-field"
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Check-out Date (Optional)</label>
                <input
                  type="date"
                  value={bookingData.checkOut}
                  onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                  className="input-field"
                />
              </div>
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-lg font-bold">Total: ₹{selectedRoom?.price}</span>
              </div>
              <div className="flex space-x-2">
                <button type="submit" className="flex-1 btn-primary">
                  Confirm Booking
                </button>
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Write a Review</h3>
            <form onSubmit={submitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                <select
                  value={reviewData.rating}
                  onChange={(e) => setReviewData({ ...reviewData, rating: Number(e.target.value) })}
                  className="input-field"
                >
                  {[5, 4, 3, 2, 1].map((num) => (
                    <option key={num} value={num}>
                      {num} Star{num > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Comment</label>
                <textarea
                  value={reviewData.comment}
                  onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                  className="input-field"
                  rows="4"
                  required
                  minLength="10"
                  maxLength="500"
                  placeholder="Share your experience..."
                />
              </div>
              <div className="flex space-x-2">
                <button type="submit" className="flex-1 btn-primary">
                  Submit Review
                </button>
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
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

export default HostelDetails;
