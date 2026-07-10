# Quick Start Guide - Hostel Management Backend

## Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- Postman (for API testing)

## Setup (5 minutes)

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
The `.env` file is already configured. Verify it contains:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 3. Start the Server
```bash
npm run dev
```

You should see:
```
MongoDB connected successfully
✓ Server running on port 5000
✓ Environment: development
```

## Test the API

### Method 1: Using cURL

```bash
# Test root endpoint
curl http://localhost:5000/

# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "user"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Method 2: Using Postman

1. Import the collection: `Hostel-Management-API.postman_collection.json`
2. Set environment variable `baseUrl` to `http://localhost:5000/api`
3. Run the requests in order:
   - Register User
   - Login (save the token)
   - Use token for protected routes

## Create Admin User (Manual)

Since there's no admin registration endpoint, create an admin user directly in MongoDB:

1. Register a normal user first
2. Go to MongoDB Atlas → Browse Collections → users
3. Find your user and change `role` to `"admin"`
4. Login again to get admin token

## Common Operations

### As User:
1. Register → Login
2. Browse hostels (GET /api/hostels)
3. View hostel details (GET /api/hostels/:id)
4. Create booking (POST /api/bookings)
5. View bookings (GET /api/bookings/my-bookings)
6. Add review (POST /api/reviews)

### As Owner:
1. Register with role "owner" → Wait for admin approval
2. Login after approval
3. Create hostel (POST /api/hostels)
4. Add rooms (POST /api/rooms)
5. View booking requests (GET /api/bookings/owner-bookings)
6. Accept/reject bookings (PUT /api/bookings/:id/status)

### As Admin:
1. Login with admin account
2. View pending owners (GET /api/admin/users?role=owner&isApproved=false)
3. Approve owners (PUT /api/admin/users/:id/approve)
4. View pending hostels (GET /api/admin/hostels?isApproved=false)
5. Approve hostels (PUT /api/admin/hostels/:id/approve)
6. View statistics (GET /api/admin/stats)

## API Endpoints Summary

### Public Endpoints (No Auth Required)
- `GET /` - API info
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/hostels` - List hostels
- `GET /api/hostels/:id` - Hostel details
- `GET /api/rooms/hostel/:hostelId` - Hostel rooms
- `GET /api/reviews/hostel/:hostelId` - Hostel reviews

### User Endpoints (Requires User Token)
- `GET /api/auth/profile` - Get profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - My bookings
- `PUT /api/bookings/:id/cancel` - Cancel booking
- `POST /api/reviews` - Add review

### Owner Endpoints (Requires Owner Token)
- `POST /api/hostels` - Create hostel
- `GET /api/hostels/my-hostels` - My hostels
- `PUT /api/hostels/:id` - Update hostel
- `POST /api/rooms` - Add room
- `PUT /api/rooms/:id` - Update room
- `GET /api/bookings/owner-bookings` - Booking requests
- `PUT /api/bookings/:id/status` - Accept/reject booking

### Admin Endpoints (Requires Admin Token)
- `GET /api/admin/users` - All users
- `PUT /api/admin/users/:id/approve` - Approve owner
- `GET /api/admin/hostels` - All hostels
- `PUT /api/admin/hostels/:id/approve` - Approve hostel
- `GET /api/admin/bookings` - All bookings
- `GET /api/admin/stats` - Statistics

## Troubleshooting

### Server won't start
- Check if port 5000 is already in use
- Verify MongoDB connection string
- Check if all dependencies are installed

### Authentication errors
- Verify JWT_SECRET is set in .env
- Check if token is included in Authorization header
- Format: `Bearer your_token_here`

### Database errors
- Verify MongoDB Atlas IP whitelist (add 0.0.0.0/0 for development)
- Check database user permissions
- Verify connection string format

## Next Steps

1. Read the full API documentation in `README.md`
2. Review code improvements in `IMPROVEMENTS.md`
3. Test all endpoints using Postman collection
4. Start building the React frontend
5. Implement file upload for images
6. Add email notifications
7. Deploy to production

## Support

For detailed API documentation, see `README.md`
For code improvements, see `IMPROVEMENTS.md`
For issues, check the troubleshooting section above

Happy coding! 🚀
