const mongoose = require('mongoose');

const hostelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide hostel name'],
    trim: true,
    minlength: [3, 'Hostel name must be at least 3 characters']
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Hostel must have an owner']
  },
  location: {
    address: {
      type: String,
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },
    state: {
      type: String,
      trim: true
    },
    pincode: {
      type: String,
      trim: true
    }
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  facilities: [{
    type: String,
    trim: true
  }],
  images: [{
    type: String,
    trim: true
  }],
  priceRange: {
    min: {
      type: Number,
      min: [0, 'Minimum price cannot be negative']
    },
    max: {
      type: Number,
      min: [0, 'Maximum price cannot be negative']
    }
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    default: 0,
    min: [0, 'Rating cannot be less than 0'],
    max: [5, 'Rating cannot be more than 5']
  },
  totalReviews: {
    type: Number,
    default: 0,
    min: [0, 'Total reviews cannot be negative']
  }
}, { 
  timestamps: true 
});

// Indexes for faster queries
hostelSchema.index({ owner: 1 });
hostelSchema.index({ 'location.city': 1, isApproved: 1 });
hostelSchema.index({ isApproved: 1, rating: -1 });
hostelSchema.index({ 'priceRange.min': 1, 'priceRange.max': 1 });

// Validate price range
hostelSchema.pre('save', function(next) {
  if (this.priceRange && this.priceRange.min && this.priceRange.max) {
    if (this.priceRange.min > this.priceRange.max) {
      next(new Error('Minimum price cannot be greater than maximum price'));
    }
  }
  next();
});

module.exports = mongoose.model('Hostel', hostelSchema);
