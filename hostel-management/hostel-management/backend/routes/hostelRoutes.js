const express = require('express');
const {
  createHostel,
  getHostels,
  getHostelById,
  updateHostel,
  deleteHostel,
  getOwnerHostels
} = require('../controllers/hostelController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getHostels)
  .post(protect, authorize('owner'), createHostel);

router.get('/my-hostels', protect, authorize('owner'), getOwnerHostels);

router.route('/:id')
  .get(getHostelById)
  .put(protect, authorize('owner'), updateHostel)
  .delete(protect, authorize('owner', 'admin'), deleteHostel);

module.exports = router;
