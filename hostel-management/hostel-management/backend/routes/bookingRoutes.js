const express = require('express');
const {
  createBooking,
  getUserBookings,
  getOwnerBookings,
  updateBookingStatus,
  cancelBooking,
  getBookingById
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('user'), createBooking);
router.get('/my-bookings', protect, authorize('user'), getUserBookings);
router.get('/owner-bookings', protect, authorize('owner'), getOwnerBookings);
router.get('/:id', protect, getBookingById);
router.put('/:id/status', protect, authorize('owner'), updateBookingStatus);
router.put('/:id/cancel', protect, authorize('user'), cancelBooking);

module.exports = router;
