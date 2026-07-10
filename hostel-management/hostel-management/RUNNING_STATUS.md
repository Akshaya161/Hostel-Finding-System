# 🚀 Hostel Management System - Running Status

## ✅ System Status: RUNNING

---

## Current Status

### Backend Server
- **Status**: ✅ Running
- **Port**: 5000
- **URL**: http://localhost:5000
- **API Base**: http://localhost:5000/api
- **Database**: Connected to MongoDB Atlas

### Frontend Application
- **Status**: ✅ Running
- **Port**: 3001 (auto-selected, 3000 was in use)
- **URL**: http://localhost:3001
- **API Connection**: Configured to http://localhost:5000/api

---

## Access the Application

### Open in Browser
```
http://localhost:3001
```

### Test the Backend API
```
http://localhost:5000
```

---

## Quick Test Steps

### 1. Register a Student Account
1. Go to: http://localhost:3001/register
2. Fill in:
   - Name: Test Student
   - Email: student@test.com
   - Password: password123
   - Role: Student
3. Click "Create Account"
4. You'll be redirected to User Dashboard

### 2. Register an Owner Account
1. Go to: http://localhost:3001/register
2. Fill in:
   - Name: Test Owner
   - Email: owner@test.com
   - Password: password123
   - Role: Hostel Owner
3. Click "Create Account"
4. Note: "Account pending admin approval"

### 3. Create Admin Account
Since admin accounts need to be created manually:

**Option 1: MongoDB Atlas**
1. Go to MongoDB Atlas
2. Browse Collections → users
3. Register a user first (as student)
4. Edit that user:
   - Change `role` to `"admin"`
   - Change `isApproved` to `true`
5. Login with those credentials

**Option 2: MongoDB Compass**
1. Connect to your database
2. Find the users collection
3. Register a user first
4. Edit: role = "admin", isApproved = true

### 4. Test Complete Flow
1. **Login as Admin** → Approve the owner
2. **Login as Owner** → Add a hostel
3. **Login as Admin** → Approve the hostel
4. **Login as Owner** → Add rooms to the hostel
5. **Login as Student** → Search and book a room
6. **Login as Owner** → Accept the booking
7. **Login as Student** → Write a review

---

## Available Features

### For Students (Users)
✅ Browse hostels
✅ Search by city
✅ Filter by price
✅ View hostel details
✅ Book rooms
✅ Manage bookings
✅ Cancel bookings
✅ Write reviews

### For Owners
✅ Add hostels
✅ Manage hostels
✅ Add rooms
✅ Manage rooms
✅ View booking requests
✅ Accept/reject bookings
✅ Dashboard with statistics

### For Admins
✅ Approve owners
✅ Approve hostels
✅ Manage users
✅ Block/unblock users
✅ View all bookings
✅ System statistics

---

## Troubleshooting

### If Frontend Won't Load
1. Check if port 3001 is accessible
2. Clear browser cache
3. Check browser console for errors
4. Verify backend is running

### If API Calls Fail
1. Verify backend is running on port 5000
2. Check `.env` file in frontend has correct API URL
3. Check browser Network tab for failed requests
4. Verify MongoDB connection in backend

### If Authentication Fails
1. Clear browser localStorage
2. Try registering a new account
3. Check backend logs for errors
4. Verify JWT_SECRET is set in backend

---

## Stop the Servers

### Stop Frontend
Press `Ctrl + C` in the frontend terminal

### Stop Backend
Press `Ctrl + C` in the backend terminal

---

## Restart the Servers

### Restart Backend
```bash
cd backend
npm run dev
```

### Restart Frontend
```bash
cd frontend
npm run dev
```

---

## Current Configuration

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Next Steps

1. ✅ Both servers are running
2. 🌐 Open http://localhost:3001 in browser
3. 👤 Register test accounts
4. 🏢 Create admin account manually
5. ✨ Test all features
6. 🎨 Customize as needed

---

## Support

### Documentation
- `SETUP_GUIDE.md` - Complete setup instructions
- `PROJECT_SUMMARY.md` - Project overview
- `backend/README.md` - Backend API docs
- `frontend/README.md` - Frontend docs

### Common Issues
- Port conflicts: Vite will auto-select next available port
- CORS errors: Verify backend CORS is enabled
- Auth errors: Clear localStorage and try again

---

## 🎉 Everything is Running!

**Frontend**: http://localhost:3001
**Backend**: http://localhost:5000

Start testing the application now! 🚀
