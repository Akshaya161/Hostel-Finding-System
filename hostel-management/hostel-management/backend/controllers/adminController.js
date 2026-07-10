const User = require('../models/User');
const Hostel = require('../models/Hostel');
const Booking = require('../models/Booking');

exports.getAllUsers = async (req, res) => {
  try {
    const { role, isApproved } = req.query;
    const query = {};
    
    if (role) query.role = role;
    if (isApproved !== undefined) query.isApproved = isApproved === 'true';

    const users = await User.find(query)
      .select('-password')
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.approveOwner = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    if (user.role !== 'owner') {
      return res.status(400).json({ 
        success: false,
        message: 'User is not an owner' 
      });
    }

    user.isApproved = true;
    await user.save();

    res.json({
      success: true,
      data: user,
      message: 'Owner approved successfully'
    });
  } catch (error) {
    console.error('Approve owner error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.blockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ 
        success: false,
        message: 'Cannot block admin users' 
      });
    }

    user.isApproved = false;
    await user.save();

    res.json({
      success: true,
      data: user,
      message: 'User blocked successfully'
    });
  } catch (error) {
    console.error('Block user error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ 
        success: false,
        message: 'Cannot delete admin users' 
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getAllHostels = async (req, res) => {
  try {
    const { isApproved } = req.query;
    const query = {};
    
    if (isApproved !== undefined) query.isApproved = isApproved === 'true';

    const hostels = await Hostel.find(query)
      .populate('owner', 'name email phone')
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: hostels.length,
      data: hostels
    });
  } catch (error) {
    console.error('Get all hostels error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.approveHostel = async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id);
    
    if (!hostel) {
      return res.status(404).json({ 
        success: false,
        message: 'Hostel not found' 
      });
    }

    hostel.isApproved = true;
    await hostel.save();

    res.json({
      success: true,
      data: hostel,
      message: 'Hostel approved successfully'
    });
  } catch (error) {
    console.error('Approve hostel error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.rejectHostel = async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id);
    
    if (!hostel) {
      return res.status(404).json({ 
        success: false,
        message: 'Hostel not found' 
      });
    }

    hostel.isApproved = false;
    await hostel.save();

    res.json({
      success: true,
      data: hostel,
      message: 'Hostel rejected'
    });
  } catch (error) {
    console.error('Reject hostel error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const { status } = req.query;
    const query = {};
    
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
    console.error('Get all bookings error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalOwners = await User.countDocuments({ role: 'owner' });
    const totalHostels = await Hostel.countDocuments();
    const approvedHostels = await Hostel.countDocuments({ isApproved: true });
    const totalBookings = await Booking.countDocuments();
    const pendingBookings = await Booking.countDocuments({ status: 'pending' });
    const pendingOwners = await User.countDocuments({ role: 'owner', isApproved: false });
    const pendingHostels = await Hostel.countDocuments({ isApproved: false });

    // Revenue calculation
    const completedBookings = await Booking.find({ status: 'accepted' });
    const totalRevenue = completedBookings.reduce((sum, booking) => sum + booking.totalAmount, 0);

    res.json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          owners: totalOwners,
          pendingOwners
        },
        hostels: {
          total: totalHostels,
          approved: approvedHostels,
          pending: pendingHostels
        },
        bookings: {
          total: totalBookings,
          pending: pendingBookings
        },
        revenue: {
          total: totalRevenue
        }
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};
