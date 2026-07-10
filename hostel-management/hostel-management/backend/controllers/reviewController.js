const Review = require('../models/Review');
const Hostel = require('../models/Hostel');
const Booking = require('../models/Booking');

exports.createReview = async (req, res) => {
  try {
    const { hostel, rating, comment } = req.body;

    // Input validation
    if (!hostel || !rating || !comment) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide hostel, rating and comment' 
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ 
        success: false,
        message: 'Rating must be between 1 and 5' 
      });
    }

    // Check if hostel exists
    const hostelData = await Hostel.findById(hostel);
    if (!hostelData) {
      return res.status(404).json({ 
        success: false,
        message: 'Hostel not found' 
      });
    }

    // Check if user has a completed booking at this hostel
    const hasBooking = await Booking.findOne({
      user: req.user._id,
      hostel,
      status: 'accepted'
    });

    if (!hasBooking) {
      return res.status(403).json({ 
        success: false,
        message: 'You can only review hostels you have booked' 
      });
    }

    // Check if review already exists
    const existingReview = await Review.findOne({ 
      user: req.user._id, 
      hostel 
    });

    if (existingReview) {
      return res.status(400).json({ 
        success: false,
        message: 'You have already reviewed this hostel' 
      });
    }

    const review = await Review.create({
      user: req.user._id,
      hostel,
      rating,
      comment
    });

    // Update hostel rating
    const reviews = await Review.find({ hostel });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

    await Hostel.findByIdAndUpdate(hostel, {
      rating: Math.round(avgRating * 10) / 10,
      totalReviews: reviews.length
    });

    const populatedReview = await Review.findById(review._id)
      .populate('user', 'name');

    res.status(201).json({
      success: true,
      data: populatedReview,
      message: 'Review added successfully'
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getHostelReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ hostel: req.params.hostelId })
      .populate('user', 'name')
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    console.error('Get hostel reviews error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const review = await Review.findById(req.params.id);
    
    if (!review) {
      return res.status(404).json({ 
        success: false,
        message: 'Review not found' 
      });
    }

    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to update this review' 
      });
    }

    if (rating) {
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ 
          success: false,
          message: 'Rating must be between 1 and 5' 
        });
      }
      review.rating = rating;
    }

    if (comment) review.comment = comment;

    await review.save();

    // Recalculate hostel rating
    const reviews = await Review.find({ hostel: review.hostel });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

    await Hostel.findByIdAndUpdate(review.hostel, {
      rating: Math.round(avgRating * 10) / 10
    });

    res.json({
      success: true,
      data: review,
      message: 'Review updated successfully'
    });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    
    if (!review) {
      return res.status(404).json({ 
        success: false,
        message: 'Review not found' 
      });
    }

    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to delete this review' 
      });
    }

    const hostelId = review.hostel;
    await Review.findByIdAndDelete(req.params.id);

    // Recalculate hostel rating
    const reviews = await Review.find({ hostel: hostelId });
    const avgRating = reviews.length > 0 
      ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length 
      : 0;

    await Hostel.findByIdAndUpdate(hostelId, {
      rating: Math.round(avgRating * 10) / 10,
      totalReviews: reviews.length
    });

    res.json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};
