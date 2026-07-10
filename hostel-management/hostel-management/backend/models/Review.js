const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Review must have a user']
  },
  hostel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hostel',
    required: [true, 'Review must have a hostel']
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5']
  },
  comment: {
    type: String,
    required: [true, 'Comment is required'],
    trim: true,
    minlength: [10, 'Comment must be at least 10 characters'],
    maxlength: [500, 'Comment cannot exceed 500 characters']
  }
}, { 
  timestamps: true 
});

// Indexes for faster queries
reviewSchema.index({ hostel: 1, createdAt: -1 });
reviewSchema.index({ user: 1, hostel: 1 }, { unique: true });
reviewSchema.index({ rating: 1 });

module.exports = mongoose.model('Review', reviewSchema);
