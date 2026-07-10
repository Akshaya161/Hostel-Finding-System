const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  hostel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hostel',
    required: [true, 'Room must belong to a hostel']
  },
  roomNumber: {
    type: String,
    required: [true, 'Room number is required'],
    trim: true
  },
  type: {
    type: String,
    enum: {
      values: ['single', 'double', 'triple', 'shared'],
      message: 'Room type must be single, double, triple, or shared'
    },
    required: [true, 'Room type is required']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  capacity: {
    type: Number,
    required: [true, 'Capacity is required'],
    min: [1, 'Capacity must be at least 1']
  },
  occupied: {
    type: Number,
    default: 0,
    min: [0, 'Occupied count cannot be negative']
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
}, { 
  timestamps: true 
});

// Indexes for faster queries
roomSchema.index({ hostel: 1, roomNumber: 1 }, { unique: true });
roomSchema.index({ hostel: 1, isAvailable: 1 });
roomSchema.index({ type: 1, price: 1 });

// Validate occupied doesn't exceed capacity
roomSchema.pre('save', function(next) {
  if (this.occupied > this.capacity) {
    next(new Error('Occupied count cannot exceed capacity'));
  }
  
  // Auto-update availability based on occupancy
  if (this.occupied >= this.capacity) {
    this.isAvailable = false;
  } else if (this.occupied < this.capacity && !this.isAvailable) {
    this.isAvailable = true;
  }
  
  next();
});

module.exports = mongoose.model('Room', roomSchema);
