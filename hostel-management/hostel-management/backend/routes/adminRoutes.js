const express = require('express');
const {
  getAllUsers,
  approveOwner,
  blockUser,
  deleteUser,
  getAllHostels,
  approveHostel,
  rejectHostel,
  getAllBookings,
  getStats
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All routes require admin authentication
router.use(protect, authorize('admin'));

// User management
router.get('/users', getAllUsers);
router.put('/users/:id/approve', approveOwner);
router.put('/users/:id/block', blockUser);
router.delete('/users/:id', deleteUser);

// Hostel management
router.get('/hostels', getAllHostels);
router.put('/hostels/:id/approve', approveHostel);
router.put('/hostels/:id/reject', rejectHostel);

// Booking management
router.get('/bookings', getAllBookings);

// Statistics
router.get('/stats', getStats);

module.exports = router;
