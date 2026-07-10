const express = require('express');
const { 
  createReview, 
  getHostelReviews, 
  updateReview, 
  deleteReview 
} = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('user'), createReview);
router.get('/hostel/:hostelId', getHostelReviews);
router.put('/:id', protect, authorize('user'), updateReview);
router.delete('/:id', protect, deleteReview);

module.exports = router;
