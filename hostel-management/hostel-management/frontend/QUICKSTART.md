# Quick Start Guide - Hostel Management Frontend

## Prerequisites
- Node.js (v14 or higher)
- Backend server running on http://localhost:5000
- npm or yarn package manager

## Installation (2 minutes)

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
Create a `.env` file in the frontend directory:
```bash
cp .env.example .env
```

The `.env` file should contain:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server
```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

## Quick Test

### Test User Registration & Login

1. **Open browser**: http://localhost:3000

2. **Register as Student**:
   - Click "Register"
   - Fill in details
   - Select role: "Student"
   - Submit

3. **Login**:
   - Use your credentials
   - You'll be redirected to User Dashboard

### Test Owner Features

1. **Register as Owner**:
   - Click "Register"
   - Fill in details
   - Select role: "Hostel Owner"
   - Submit
   - Note: Owner accounts need admin approval

2. **Create Admin User** (Manual - in MongoDB):
   - Register a normal user first
   - Go to MongoDB Atlas → Browse Collections → users
   - Find your user and change `role` to `"admin"`
   - Login again with admin credentials

3. **Approve Owner** (As Admin):
   - Login as admin
   - Go to Admin Dashboard → Manage Users
   - Find pending owner
   - Click approve

4. **Add Hostel** (As Owner):
   - Login as owner
   - Click "Add Hostel"
   - Fill in hostel details
   - Submit (awaits admin approval)

5. **Approve Hostel** (As Admin):
   - Login as admin
   - Go to Admin Dashboard → Manage Hostels
   - Find pending hostel
   - Click approve

6. **Add Rooms** (As Owner):
   - Go to "Manage Hostels"
   - Click "Rooms" on your hostel
   - Add room details
   - Submit

### Test Booking Flow

1. **Search Hostels** (As User):
   - Go to "Search Hostels"
   - Filter by city or price
   - Click on a hostel

2. **Book Room**:
   - View hostel details
   - Click "Book Now" on available room
   - Select check-in date
   - Confirm booking

3. **Manage Booking** (As Owner):
   - Login as owner
   - View pending requests in dashboard
   - Accept or reject booking

4. **View Booking** (As User):
   - Go to User Dashboard
   - See booking status
   - Cancel if needed

## Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Project Structure Overview

```
frontend/
├── src/
│   ├── admin/              # Admin-only pages
│   ├── components/         # Reusable UI components
│   ├── context/            # React Context (Auth)
│   ├── dashboards/         # Role-based dashboards
│   ├── owner/              # Owner-only pages
│   ├── pages/              # Public pages
│   ├── routes/             # Route protection
│   ├── services/           # API integration
│   ├── App.jsx             # Main app
│   └── main.jsx            # Entry point
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
└── vite.config.js          # Vite configuration
```

## Key Features

### For Students (Users)
✅ Browse and search hostels
✅ View hostel details and rooms
✅ Book rooms
✅ Manage bookings
✅ Write reviews

### For Hostel Owners
✅ Add and manage hostels
✅ Add and manage rooms
✅ View booking requests
✅ Accept/reject bookings
✅ Dashboard with statistics

### For Admins
✅ Approve owners
✅ Approve hostels
✅ Manage all users
✅ View system statistics
✅ Monitor all bookings

## Common Routes

### Public Routes
- `/` - Home page
- `/login` - Login
- `/register` - Register
- `/hostels` - Search hostels
- `/hostels/:id` - Hostel details

### User Routes
- `/user/dashboard` - User dashboard

### Owner Routes
- `/owner/dashboard` - Owner dashboard
- `/owner/add-hostel` - Add hostel
- `/owner/manage-hostels` - Manage hostels
- `/owner/manage-rooms/:id` - Manage rooms

### Admin Routes
- `/admin/dashboard` - Admin dashboard
- `/admin/users` - Manage users
- `/admin/hostels` - Manage hostels
- `/admin/stats` - System statistics

## Troubleshooting

### Port Already in Use
If port 3000 is busy, Vite will automatically use the next available port.

### API Connection Failed
1. Verify backend is running: http://localhost:5000
2. Check `.env` file has correct API URL
3. Check browser console for CORS errors

### Authentication Issues
1. Clear browser localStorage
2. Check JWT token in localStorage
3. Verify backend authentication is working

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Styling Issues
```bash
# Rebuild Tailwind
npm run dev
```

## Environment Variables

```env
# API Base URL
VITE_API_URL=http://localhost:5000/api

# For production
# VITE_API_URL=https://your-api-domain.com/api
```

## Development Tips

### Hot Module Replacement
Vite provides instant HMR - changes reflect immediately without full page reload.

### Component Development
- Keep components small and focused
- Use props for reusability
- Extract common logic to custom hooks

### State Management
- Use Context API for global state (Auth)
- Use local state for component-specific data
- Use services for API calls

### Styling
- Use Tailwind utility classes
- Custom classes defined in `index.css`
- Responsive design with Tailwind breakpoints

## Testing Checklist

- [ ] User registration works
- [ ] User login works
- [ ] Owner registration works
- [ ] Admin can approve owners
- [ ] Owner can add hostels
- [ ] Admin can approve hostels
- [ ] Owner can add rooms
- [ ] User can search hostels
- [ ] User can book rooms
- [ ] Owner can manage bookings
- [ ] User can write reviews
- [ ] All dashboards load correctly
- [ ] Responsive design works on mobile

## Production Deployment

### Build
```bash
npm run build
```

### Deploy
The `dist` folder contains the production build. Deploy to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

### Environment Variables
Set `VITE_API_URL` to your production API URL.

## Browser Support

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)

## Performance

- Code splitting with React Router
- Lazy loading for routes
- Optimized images
- Minified production build
- Tree shaking

## Security

- JWT tokens in localStorage
- Protected routes with role checking
- Input validation
- XSS protection via React
- API request interceptors

## Next Steps

1. ✅ Complete backend setup
2. ✅ Install frontend dependencies
3. ✅ Configure environment
4. ✅ Start development server
5. ✅ Test all features
6. 🚀 Deploy to production

## Support

For issues:
1. Check browser console for errors
2. Verify backend is running
3. Check API responses in Network tab
4. Review backend logs

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)

---

Happy coding! 🚀
