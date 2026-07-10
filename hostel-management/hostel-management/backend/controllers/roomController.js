const Room = require('../models/Room');
const Hostel = require('../models/Hostel');

exports.createRoom = async (req, res) => {
  try {
    const { hostel, roomNumber, type, price, capacity } = req.body;

    // Input validation
    if (!hostel || !roomNumber || !type || !price || !capacity) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide all required fields' 
      });
    }

    const hostelData = await Hostel.findById(hostel);
    if (!hostelData) {
      return res.status(404).json({ 
        success: false,
        message: 'Hostel not found' 
      });
    }

    if (hostelData.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to add rooms to this hostel' 
      });
    }

    // Check for duplicate room number
    const existingRoom = await Room.findOne({ hostel, roomNumber });
    if (existingRoom) {
      return res.status(400).json({ 
        success: false,
        message: 'Room number already exists in this hostel' 
      });
    }

    const room = await Room.create(req.body);
    
    res.status(201).json({
      success: true,
      data: room,
      message: 'Room created successfully'
    });
  } catch (error) {
    console.error('Create room error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getRoomsByHostel = async (req, res) => {
  try {
    const rooms = await Room.find({ hostel: req.params.hostelId })
      .sort('roomNumber');
    
    res.json({
      success: true,
      count: rooms.length,
      data: rooms
    });
  } catch (error) {
    console.error('Get rooms error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id)
      .populate('hostel', 'name location owner');
    
    if (!room) {
      return res.status(404).json({ 
        success: false,
        message: 'Room not found' 
      });
    }

    res.json({
      success: true,
      data: room
    });
  } catch (error) {
    console.error('Get room error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ 
        success: false,
        message: 'Invalid room ID' 
      });
    }
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate('hostel');
    
    if (!room) {
      return res.status(404).json({ 
        success: false,
        message: 'Room not found' 
      });
    }

    if (room.hostel.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to update this room' 
      });
    }

    // Check if room number is being changed and if it already exists
    if (req.body.roomNumber && req.body.roomNumber !== room.roomNumber) {
      const existingRoom = await Room.findOne({ 
        hostel: room.hostel._id, 
        roomNumber: req.body.roomNumber 
      });
      
      if (existingRoom) {
        return res.status(400).json({ 
          success: false,
          message: 'Room number already exists in this hostel' 
        });
      }
    }

    const updated = await Room.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: updated,
      message: 'Room updated successfully'
    });
  } catch (error) {
    console.error('Update room error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate('hostel');
    
    if (!room) {
      return res.status(404).json({ 
        success: false,
        message: 'Room not found' 
      });
    }

    if (room.hostel.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to delete this room' 
      });
    }

    // Check if room has active bookings
    const Booking = require('../models/Booking');
    const activeBookings = await Booking.countDocuments({
      room: req.params.id,
      status: { $in: ['pending', 'accepted'] }
    });

    if (activeBookings > 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Cannot delete room with active bookings' 
      });
    }

    await Room.findByIdAndDelete(req.params.id);
    
    res.json({ 
      success: true,
      message: 'Room deleted successfully' 
    });
  } catch (error) {
    console.error('Delete room error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.toggleRoomAvailability = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate('hostel');
    
    if (!room) {
      return res.status(404).json({ 
        success: false,
        message: 'Room not found' 
      });
    }

    if (room.hostel.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to update this room' 
      });
    }

    room.isAvailable = !room.isAvailable;
    await room.save();

    res.json({
      success: true,
      data: room,
      message: `Room ${room.isAvailable ? 'enabled' : 'disabled'} successfully`
    });
  } catch (error) {
    console.error('Toggle room availability error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};
