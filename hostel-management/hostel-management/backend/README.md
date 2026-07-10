# Hostel Management System - Backend API

A comprehensive REST API for managing hostels, bookings, reviews, and user authentication built with Node.js, Express, and MongoDB.

## Features

- JWT-based authentication
- Role-based access control (User, Owner, Admin)
- Hostel management with approval workflow
- Room management and availability tracking
- Booking system with status management
- Review and rating system
- Admin dashboard with statistics
- Input validation and error handling
- MongoDB indexes for optimized queries

## Tech Stack

- Node.js & Express.js
- MongoDB & Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Express Validator for input validation

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 3. Run the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Documentation

Base URL: `http://localhost:5000/api`

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user",
  "phone": "1234567890"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isApproved": true,
    "token": "jwt_token_here"
  },
  "message": "Registration successful"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer {token}
```

#### Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "9876543210"
}
```

### Hostel Endpoints

#### Get All Hostels (Public)
```http
GET /api/hostels?city=Mumbai&minPrice=1000&maxPrice=5000&page=1&limit=10
```

#### Get Hostel by ID
```http
GET /api/hostels/:id
```

#### Create Hostel (Owner only)
```http
POST /api/hostels
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Sunshine Hostel",
  "location": {
    "address": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "description": "A comfortable hostel near the beach",
  "facilities": ["WiFi", "AC", "Parking"],
  "images": ["url1", "url2"],
  "priceRange": {
    "min": 1000,
    "max": 3000
  }
}
```

#### Update Hostel (Owner only)
```http
PUT /api/hostels/:id
Authorization: Bearer {token}
Content-Type: application/json
```

#### Delete Hostel (Owner/Admin)
```http
DELETE /api/hostels/:id
Authorization: Bearer {token}
```

#### Get Owner's Hostels
```http
GET /api/hostels/my-hostels
Authorization: Bearer {token}
```

### Room Endpoints

#### Create Room (Owner only)
```http
POST /api/rooms
Authorization: Bearer {token}
Content-Type: application/json

{
  "hostel": "hostel_id",
  "roomNumber": "101",
  "type": "double",
  "price": 2000,
  "capacity": 2
}
```

#### Get Rooms by Hostel
```http
GET /api/rooms/hostel/:hostelId
```

#### Get Room by ID
```http
GET /api/rooms/:id
```

#### Update Room (Owner only)
```http
PUT /api/rooms/:id
Authorization: Bearer {token}
```

#### Toggle Room Availability (Owner only)
```http
PUT /api/rooms/:id/toggle
Authorization: Bearer {token}
```

#### Delete Room (Owner only)
```http
DELETE /api/rooms/:id
Authorization: Bearer {token}
```

### Booking Endpoints

#### Create Booking (User only)
```http
POST /api/bookings
Authorization: Bearer {token}
Content-Type: application/json

{
  "hostel": "hostel_id",
  "room": "room_id",
  "checkIn": "2024-12-01",
  "checkOut": "2024-12-05",
  "totalAmount": 8000
}
```

#### Get User Bookings
```http
GET /api/bookings/my-bookings?status=pending
Authorization: Bearer {token}
```

#### Get Owner Bookings
```http
GET /api/bookings/owner-bookings?status=pending
Authorization: Bearer {token}
```

#### Get Booking by ID
```http
GET /api/bookings/:id
Authorization: Bearer {token}
```

#### Update Booking Status (Owner only)
```http
PUT /api/bookings/:id/status
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "accepted"
}
```

#### Cancel Booking (User only)
```http
PUT /api/bookings/:id/cancel
Authorization: Bearer {token}
```

### Review Endpoints

#### Create Review (User only)
```http
POST /api/reviews
Authorization: Bearer {token}
Content-Type: application/json

{
  "hostel": "hostel_id",
  "rating": 5,
  "comment": "Great place to stay!"
}
```

#### Get Hostel Reviews
```http
GET /api/reviews/hostel/:hostelId
```

#### Update Review (User only)
```http
PUT /api/reviews/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "rating": 4,
  "comment": "Updated review"
}
```

#### Delete Review (User/Admin)
```http
DELETE /api/reviews/:id
Authorization: Bearer {token}
```

### Admin Endpoints

All admin endpoints require admin authentication.

#### Get All Users
```http
GET /api/admin/users?role=owner&isApproved=false
Authorization: Bearer {admin_token}
```

#### Approve Owner
```http
PUT /api/admin/users/:id/approve
Authorization: Bearer {admin_token}
```

#### Block User
```http
PUT /api/admin/users/:id/block
Authorization: Bearer {admin_token}
```

#### Delete User
```http
DELETE /api/admin/users/:id
Authorization: Bearer {admin_token}
```

#### Get All Hostels
```http
GET /api/admin/hostels?isApproved=false
Authorization: Bearer {admin_token}
```

#### Approve Hostel
```http
PUT /api/admin/hostels/:id/approve
Authorization: Bearer {admin_token}
```

#### Reject Hostel
```http
PUT /api/admin/hostels/:id/reject
Authorization: Bearer {admin_token}
```

#### Get All Bookings
```http
GET /api/admin/bookings?status=pending
Authorization: Bearer {admin_token}
```

#### Get Statistics
```http
GET /api/admin/stats
Authorization: Bearer {admin_token}
```

Response:
```json
{
  "success": true,
  "data": {
    "users": {
      "total": 150,
      "owners": 25,
      "pendingOwners": 5
    },
    "hostels": {
      "total": 50,
      "approved": 45,
      "pending": 5
    },
    "bookings": {
      "total": 200,
      "pending": 15
    },
    "revenue": {
      "total": 500000
    }
  }
}
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Database Models

### User
- name, email, password, role, phone, isApproved
- Roles: user, owner, admin

### Hostel
- name, owner, location, description, facilities, images, priceRange, isApproved, rating, totalReviews

### Room
- hostel, roomNumber, type, price, capacity, occupied, isAvailable
- Types: single, double, triple, shared

### Booking
- user, hostel, room, status, checkIn, checkOut, totalAmount
- Status: pending, accepted, rejected, cancelled

### Review
- user, hostel, rating, comment

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Input validation
- Protected routes
- Error handling

## Testing with Postman

1. Import the API endpoints into Postman
2. Create an environment with `baseUrl` = `http://localhost:5000/api`
3. Register a user and save the token
4. Use the token in Authorization header for protected routes

## Production Deployment

1. Set `NODE_ENV=production` in environment variables
2. Use a strong JWT_SECRET
3. Enable MongoDB Atlas IP whitelist
4. Use HTTPS in production
5. Set up proper CORS configuration
6. Enable rate limiting
7. Add request logging

## Support

For issues or questions, please create an issue in the repository.
