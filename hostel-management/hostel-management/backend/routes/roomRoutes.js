const express = require('express');
const {
  createRoom,
  getRoomsByHostel,
  getRoomById,
  updateRoom,
  deleteRoom,
  toggleRoomAvailability
} = require('../controllers/roomController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('owner'), createRoom);
router.get('/hostel/:hostelId', getRoomsByHostel);
router.get('/:id', getRoomById);
router.put('/:id', protect, authorize('owner'), updateRoom);
router.put('/:id/toggle', protect, authorize('owner'), toggleRoomAvailability);
router.delete('/:id', protect, authorize('owner'), deleteRoom);

module.exports = router;
