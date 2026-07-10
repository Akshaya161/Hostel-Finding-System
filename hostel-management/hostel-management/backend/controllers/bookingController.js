const Booking = require('../models/Booking');
const Room = require('../models/Room');
const Hostel = require('../models/Hostel');

exports.createBooking = async (req, res) => {
  try {
    const { hostel, room, checkIn, checkOut, totalAmount } = req.body;

    // Input validation
    if (!hostel || !room || !checkIn || !totalAmount) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide all required fields' 
      });
    }

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = checkOut ? new Date(checkOut) : null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkInDate < today) {
      return res.status(400).json({ 
        success: false,
        message: 'Check-in date cannot be in the past' 
      });
    }

    if (checkOutDate && checkOutDate <= checkInDate) {
      return res.status(400).json({ 
        success: false,
        message: 'Check-out date must be after check-in date' 
      });
    }

    // Check room availability
    const roomData = await Room.findById(room);
    if (!roomData) {
      return res.status(404).json({ 
        success: false,
        message: 'Room not found' 
      });
    }

    if (!roomData.isAvailable) {
      return res.status(400).json({ 
        success: false,
        message: 'Room is not available' 
      });
    }

    if (roomData.occupied >= roomData.capacity) {
      return res.status(400).json({ 
        success: false,
        message: 'Room is fully occupied' 
      });
    }

    // Check hostel is approved
    const hostelData = await Hostel.findById(hostel);
    if (!hostelData || !hostelData.isApproved) {
      return res.status(400).json({ 
        success: false,
        message: 'Hostel is not available for booking' 
      });
    }

    const booking = await Booking.create({
      user: req.user._id,
      hostel,
      room,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      totalAmount
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate('hostel', 'name location')
      .populate('room', 'roomNumber type price');

    res.status(201).json({
      success: true,
      data: populatedBooking,
      message: 'Booking request sent successfully'
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const { status } = req.query;
    const query = { user: req.user._id };
    
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate('hostel', 'name location images')
      .populate('room', 'roomNumber type price')
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getOwnerBookings = async (req, res) => {
  try {
    const { status } = req.query;
    
    const hostels = await Hostel.find({ owner: req.user._id }).select('_id');
    const hostelIds = hostels.map(h => h._id);

    const query = { hostel: { $in: hostelIds } };
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate('user', 'name email phone')
      .populate('hostel', 'name location')
      .populate('room', 'roomNumber type price')
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error('Get owner bookings error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ 
        success: false,
        message: 'Invalid status. Must be "accepted" or "rejected"' 
      });
    }

    const booking = await Booking.findById(req.params.id).populate('hostel');

    if (!booking) {
      return res.status(404).json({ 
        success: false,
        message: 'Booking not found' 
      });
    }

    if (booking.status !== 'pending') {
      return res.status(400).json({ 
        success: false,
        message: `Cannot update booking with status: ${booking.status}` 
      });
    }

    if (booking.hostel.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to update this booking' 
      });
    }

    booking.status = status;
    await booking.save();

    // Update room occupancy if accepted
    if (status === 'accepted') {
      const room = await Room.findById(booking.room);
      if (room && room.occupied < room.capacity) {
        room.occupied += 1;
        if (room.occupied >= room.capacity) {
          room.isAvailable = false;
        }
        await room.save();
      }
    }

    const updatedBooking = await Booking.findById(booking._id)
      .populate('user', 'name email phone')
      .populate('hostel', 'name')
      .populate('room', 'roomNumber type');

    res.json({
      success: true,
      data: updatedBooking,
      message: `Booking ${status} successfully`
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ 
        success: false,
        message: 'Booking not found' 
      });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to cancel this booking' 
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ 
        success: false,
        message: 'Booking is already cancelled' 
      });
    }

    if (booking.status === 'accepted') {
      // Free up room space
      const room = await Room.findById(booking.room);
      if (room && room.occupied > 0) {
        room.occupied -= 1;
        room.isAvailable = true;
        await room.save();
      }
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      success: true,
      data: booking,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('hostel', 'name location images facilities')
      .populate('room', 'roomNumber type price capacity');

    if (!booking) {
      return res.status(404).json({ 
        success: false,
        message: 'Booking not found' 
      });
    }

    // Check authorization
    const isOwner = booking.hostel.owner && booking.hostel.owner.toString() === req.user._id.toString();
    const isUser = booking.user._id.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isUser && !isAdmin) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to view this booking' 
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};
