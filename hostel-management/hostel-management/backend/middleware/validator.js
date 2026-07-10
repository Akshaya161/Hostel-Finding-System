const { body, validationResult } = require('express-validator');

// Validation middleware
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// Registration validation rules
exports.registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('phone')
    .optional()
    .trim()
    .isMobilePhone()
    .withMessage('Please provide a valid phone number'),
  body('role')
    .optional()
    .isIn(['user', 'owner'])
    .withMessage('Role must be either user or owner')
];

// Login validation rules
exports.loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Hostel validation rules
exports.hostelValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Hostel name is required')
    .isLength({ min: 3 })
    .withMessage('Hostel name must be at least 3 characters'),
  body('location.city')
    .trim()
    .notEmpty()
    .withMessage('City is required'),
  body('location.address')
    .optional()
    .trim(),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  body('priceRange.min')
    .optional()
    .isNumeric()
    .withMessage('Minimum price must be a number'),
  body('priceRange.max')
    .optional()
    .isNumeric()
    .withMessage('Maximum price must be a number')
];

// Room validation rules
exports.roomValidation = [
  body('hostel')
    .notEmpty()
    .withMessage('Hostel ID is required')
    .isMongoId()
    .withMessage('Invalid hostel ID'),
  body('roomNumber')
    .trim()
    .notEmpty()
    .withMessage('Room number is required'),
  body('type')
    .notEmpty()
    .withMessage('Room type is required')
    .isIn(['single', 'double', 'triple', 'shared'])
    .withMessage('Invalid room type'),
  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isNumeric()
    .withMessage('Price must be a number')
    .custom((value) => value > 0)
    .withMessage('Price must be greater than 0'),
  body('capacity')
    .notEmpty()
    .withMessage('Capacity is required')
    .isInt({ min: 1 })
    .withMessage('Capacity must be at least 1')
];

// Booking validation rules
exports.bookingValidation = [
  body('hostel')
    .notEmpty()
    .withMessage('Hostel ID is required')
    .isMongoId()
    .withMessage('Invalid hostel ID'),
  body('room')
    .notEmpty()
    .withMessage('Room ID is required')
    .isMongoId()
    .withMessage('Invalid room ID'),
  body('checkIn')
    .notEmpty()
    .withMessage('Check-in date is required')
    .isISO8601()
    .withMessage('Invalid check-in date format'),
  body('checkOut')
    .optional()
    .isISO8601()
    .withMessage('Invalid check-out date format'),
  body('totalAmount')
    .notEmpty()
    .withMessage('Total amount is required')
    .isNumeric()
    .withMessage('Total amount must be a number')
    .custom((value) => value > 0)
    .withMessage('Total amount must be greater than 0')
];

// Review validation rules
exports.reviewValidation = [
  body('hostel')
    .notEmpty()
    .withMessage('Hostel ID is required')
    .isMongoId()
    .withMessage('Invalid hostel ID'),
  body('rating')
    .notEmpty()
    .withMessage('Rating is required')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('comment')
    .trim()
    .notEmpty()
    .withMessage('Comment is required')
    .isLength({ min: 10, max: 500 })
    .withMessage('Comment must be between 10 and 500 characters')
];
