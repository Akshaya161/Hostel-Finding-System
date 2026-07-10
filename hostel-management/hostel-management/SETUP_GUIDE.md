# Complete Setup Guide - Hostel Management System

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Node.js v14+ installed
- MongoDB Atlas account (or local MongoDB)
- Git (optional)
- Code editor (VS Code recommended)

---

## Step 1: Backend Setup

### 1.1 Install Backend Dependencies
```bash
cd backend
npm install
```

### 1.2 Configure Environment Variables
Create `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hostel-management?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
NODE_ENV=development
```

**MongoDB URI Setup:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Get connection string
5. Replace `<password>` with your password
6. Add database name: `hostel-management`

**JWT Secret:**
Generate a random secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 1.3 Start Backend Server
```bash
npm run dev
```

✅ **Success**: You should see:
```
MongoDB connected successfully
✓ Server running on port 5000
✓ Environment: development
```

### 1.4 Test Backend
Open browser: http://localhost:5000
You should see: `{"message":"Hostel Management API","version":"1.0.0","status":"running"}`

---

## Step 2: Frontend Setup

### 2.1 Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 2.2 Configure Environment Variables
The `.env` file is already created with:
```env
VITE_API_URL=http://localhost:5000/api
```

### 2.3 Start Frontend Server
```bash
npm run dev
```

✅ **Success**: You should see:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 2.4 Test Frontend
Open browser: http://localhost:3000
You should see the Hostel Management home page.

---

## Step 3: Create Test Accounts

### 3.1 Create Student Account
1. Go to http://localhost:3000/register
2. Fill in:
   - Name: Test Student
   - Email: student@test.com
   - Password: password123
   - Phone: 1234567890
   - Role: Student
3. Click "Create Account"
4. You'll be redirected to User Dashboard

### 3.2 Create Owner Account
1. Logout (if logged in)
2. Go to http://localhost:3000/register
3. Fill in:
   - Name: Test Owner
   - Email: owner@test.com
   - Password: password123
   - Phone: 9876543210
   - Role: Hostel Owner
4. Click "Create Account"
5. You'll see: "Registration successful! Your account is pending admin approval."

### 3.3 Create Admin Account (Manual)

**Option A: Using MongoDB Compass**
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect using your MongoDB URI
3. Navigate to: `hostel-management` → `users`
4. Register a new user first (as student)
5. Find that user and edit:
   - Change `role` to `"admin"`
   - Change `isApproved` to `true`
6. Save changes

**Option B: Using MongoDB Atlas**
1. Go to MongoDB Atlas
2. Click "Browse Collections"
3. Select `hostel-management` database → `users` collection
4. Register a new user first
5. Find that user and click "Edit"
6. Change `role` to `"admin"`
7. Change `isApproved` to `true`
8. Click "Update"

**Option C: Using MongoDB Shell**
```javascript
// Connect to your database
use hostel-management

// Register a user first, then update:
db.users.updateOne(
  { email: "admin@test.com" },
  { $set: { role: "admin", isApproved: true } }
)
```

---

## Step 4: Test Complete Workflow

### 4.1 Admin Approves Owner
1. Login as admin (admin@test.com)
2. Go to Admin Dashboard
3. Click "Manage Users"
4. Find "Test Owner" with status "Pending"
5. Click approve button (✓)
6. Owner is now approved

### 4.2 Owner Adds Hostel
1. Logout and login as owner (owner@test.com)
2. Go to Owner Dashboard
3. Click "Add Hostel"
4. Fill in details:
   ```
   Hostel Name: Sunshine Hostel
   City: Mumbai
   State: Maharashtra
   Address: 123 Main Street
   Description: A comfortable hostel near the beach
   Facilities: WiFi, AC, Parking, Laundry
   Min Price: 3000
   Max Price: 8000
   ```
5. Click "Create Hostel"
6. You'll see: "Hostel created successfully! Awaiting admin approval."

### 4.3 Admin Approves Hostel
1. Logout and login as admin
2. Go to Admin Dashboard → Manage Hostels
3. Find "Sunshine Hostel" with status "Pending"
4. Click approve button (✓)
5. Hostel is now visible to users

### 4.4 Owner Adds Rooms
1. Logout and login as owner
2. Go to "Manage Hostels"
3. Click "Rooms" button on Sunshine Hostel
4. Click "Add Room"
5. Fill in details:
   ```
   Room Number: 101
   Type: Double
   Price: 5000
   Capacity: 2
   ```
6. Click "Add Room"
7. Repeat for more rooms (102, 103, etc.)

### 4.5 User Books Room
1. Logout and login as student (student@test.com)
2. Go to "Search Hostels"
3. Search for "Mumbai"
4. Click on "Sunshine Hostel"
5. View hostel details
6. Click "Book Now" on an available room
7. Select check-in date (today or future)
8. Click "Confirm Booking"
9. Booking request sent!

### 4.6 Owner Manages Booking
1. Logout and login as owner
2. Go to Owner Dashboard
3. See pending booking request
4. Click "Accept" to approve
5. Room occupancy is updated

### 4.7 User Writes Review
1. Logout and login as student
2. Go to "Search Hostels"
3. Click on "Sunshine Hostel"
4. Click "Write Review"
5. Select rating (1-5 stars)
6. Write comment
7. Submit review
8. Review appears on hostel page

---

## Step 5: Verify Everything Works

### Backend Checklist
- [ ] Server starts without errors
- [ ] MongoDB connects successfully
- [ ] Can register users
- [ ] Can login users
- [ ] JWT tokens are generated
- [ ] Protected routes work
- [ ] Role-based access works

### Frontend Checklist
- [ ] Application loads
- [ ] Can navigate between pages
- [ ] Registration works
- [ ] Login works
- [ ] User dashboard loads
- [ ] Owner dashboard loads
- [ ] Admin dashboard loads
- [ ] Can search hostels
- [ ] Can view hostel details
- [ ] Can create bookings
- [ ] Responsive on mobile

---

## Common Issues & Solutions

### Issue 1: MongoDB Connection Failed
**Error**: `MongoDB connection error: bad auth`

**Solution**:
1. Check username and password in MongoDB URI
2. Verify database user has read/write permissions
3. Check Network Access in MongoDB Atlas (add 0.0.0.0/0 for development)
4. Ensure connection string includes database name

### Issue 2: Port Already in Use
**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Issue 3: JWT Token Invalid
**Error**: `Not authorized` or `Invalid token`

**Solution**:
1. Clear browser localStorage
2. Login again
3. Check JWT_SECRET matches in backend
4. Verify token expiration (default: 30 days)

### Issue 4: CORS Error
**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solution**:
1. Verify backend CORS is enabled
2. Check frontend API URL in `.env`
3. Restart both servers

### Issue 5: Cannot Approve Owner
**Error**: Owner registration but can't login

**Solution**:
1. Create admin account first (see Step 3.3)
2. Login as admin
3. Approve owner from admin panel
4. Owner can now login

---

## Production Deployment

### Backend Deployment (Heroku Example)

1. **Create Heroku App**
```bash
heroku create hostel-management-api
```

2. **Set Environment Variables**
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set NODE_ENV=production
```

3. **Deploy**
```bash
git push heroku main
```

### Frontend Deployment (Vercel Example)

1. **Build Frontend**
```bash
cd frontend
npm run build
```

2. **Deploy to Vercel**
```bash
npm install -g vercel
vercel
```

3. **Set Environment Variable**
In Vercel dashboard, set:
```
VITE_API_URL=https://your-api-domain.herokuapp.com/api
```

---

## Development Workflow

### Daily Development
1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Make changes
4. Test in browser
5. Commit changes

### Adding New Features
1. Backend: Add route → controller → test
2. Frontend: Add service → component → page
3. Test integration
4. Update documentation

---

## Useful Commands

### Backend
```bash
# Development
npm run dev

# Production
npm start

# Install dependencies
npm install

# Check for errors
npm run lint
```

### Frontend
```bash
# Development
npm run dev

# Build
npm run build

# Preview build
npm run preview

# Install dependencies
npm install
```

---

## Project URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Docs**: http://localhost:5000/api
- **MongoDB Atlas**: https://cloud.mongodb.com

---

## Support

### Documentation
- Backend README: `backend/README.md`
- Frontend README: `frontend/README.md`
- API Documentation: `backend/README.md`
- Project Summary: `PROJECT_SUMMARY.md`

### Testing
- Postman Collection: `backend/Hostel-Management-API.postman_collection.json`
- Import into Postman for API testing

### Troubleshooting
1. Check browser console for errors
2. Check backend terminal for errors
3. Verify MongoDB connection
4. Clear browser cache and localStorage
5. Restart both servers

---

## Next Steps

1. ✅ Complete setup
2. ✅ Test all features
3. 🎨 Customize styling
4. 📸 Add image upload
5. 💳 Integrate payments
6. 📧 Add email notifications
7. 🚀 Deploy to production

---

## Congratulations! 🎉

Your Hostel Management System is now fully set up and running!

**What you've built:**
- ✅ Full-stack MERN application
- ✅ Role-based authentication
- ✅ Complete booking system
- ✅ Admin panel
- ✅ Responsive design
- ✅ Production-ready code

**Start using the application:**
1. Register different user types
2. Test all features
3. Customize as needed
4. Deploy to production

Happy coding! 🚀
