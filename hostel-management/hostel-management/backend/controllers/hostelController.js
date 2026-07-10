const Hostel = require('../models/Hostel');

exports.createHostel = async (req, res) => {
  try {
    const { name, location, description, facilities, images, priceRange } = req.body;

    // Input validation
    if (!name || !location || !location.city) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide hostel name and location' 
      });
    }

    const hostel = await Hostel.create({
      name,
      location,
      description,
      facilities,
      images,
      priceRange,
      owner: req.user._id
    });

    res.status(201).json({
      success: true,
      data: hostel,
      message: 'Hostel created successfully. Awaiting admin approval.'
    });
  } catch (error) {
    console.error('Create hostel error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getHostels = async (req, res) => {
  try {
    const { city, minPrice, maxPrice, page = 1, limit = 10 } = req.query;
    const query = { isApproved: true };

    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }
    
    if (minPrice || maxPrice) {
      query.$and = [];
      if (minPrice) {
        query.$and.push({ 'priceRange.min': { $gte: Number(minPrice) } });
      }
      if (maxPrice) {
        query.$and.push({ 'priceRange.max': { $lte: Number(maxPrice) } });
      }
    }

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Hostel.countDocuments(query);
    
    const hostels = await Hostel.find(query)
      .populate('owner', 'name email phone')
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      count: hostels.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data: hostels
    });
  } catch (error) {
    console.error('Get hostels error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getHostelById = async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id)
      .populate('owner', 'name email phone');
    
    if (!hostel) {
      return res.status(404).json({ 
        success: false,
        message: 'Hostel not found' 
      });
    }

    res.json({
      success: true,
      data: hostel
    });
  } catch (error) {
    console.error('Get hostel error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ 
        success: false,
        message: 'Invalid hostel ID' 
      });
    }
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.updateHostel = async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id);
    
    if (!hostel) {
      return res.status(404).json({ 
        success: false,
        message: 'Hostel not found' 
      });
    }

    if (hostel.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to update this hostel' 
      });
    }

    const updated = await Hostel.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: updated,
      message: 'Hostel updated successfully'
    });
  } catch (error) {
    console.error('Update hostel error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.deleteHostel = async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id);
    
    if (!hostel) {
      return res.status(404).json({ 
        success: false,
        message: 'Hostel not found' 
      });
    }

    if (hostel.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to delete this hostel' 
      });
    }

    await Hostel.findByIdAndDelete(req.params.id);
    
    res.json({ 
      success: true,
      message: 'Hostel deleted successfully' 
    });
  } catch (error) {
    console.error('Delete hostel error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

exports.getOwnerHostels = async (req, res) => {
  try {
    const hostels = await Hostel.find({ owner: req.user._id })
      .sort('-createdAt');
    
    res.json({
      success: true,
      count: hostels.length,
      data: hostels
    });
  } catch (error) {
    console.error('Get owner hostels error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};
