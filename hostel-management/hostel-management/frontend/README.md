# Hostel Management System - Frontend

A modern, responsive React frontend for the Hostel Management System built with Vite, React Router, Tailwind CSS, and Axios.

## Features

### User Features
- Browse and search hostels by location and price
- View detailed hostel information with rooms and reviews
- Book rooms with date selection
- View and manage bookings
- Cancel bookings
- Write reviews and ratings

### Owner Features
- Add and manage hostels
- Add and manage rooms
- View and respond to booking requests
- Accept or reject bookings
- Toggle room availability
- Dashboard with statistics

### Admin Features
- Approve/reject hostel owners
- Approve/reject hostels
- Manage all users
- Block/unblock users
- View system statistics
- Monitor all bookings
- Comprehensive analytics dashboard

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Icons** - Icon library
- **Context API** - State management

## Project Structure

```
frontend/
├── src/
│   ├── admin/              # Admin pages
│   │   ├── ManageHostels.jsx
│   │   ├── ManageUsers.jsx
│   │   └── SystemStats.jsx
│   ├── components/         # Reusable components
│   │   ├── Footer.jsx
│   │   ├── HostelCard.jsx
│   │   ├── Navbar.jsx
│   │   └── RoomCard.jsx
│   ├── context/            # React Context
│   │   └── AuthContext.jsx
│   ├── dashboards/         # Role-based dashboards
│   │   ├── AdminDashboard.jsx
│   │   ├── OwnerDashboard.jsx
│   │   └── UserDashboard.jsx
│   ├── owner/              # Owner pages
│   │   ├── AddHostel.jsx
│   │   ├── ManageHostels.jsx
│   │   └── ManageRooms.jsx
│   ├── pages/              # Public pages
│   │   ├── Home.jsx
│   │   ├── HostelDetails.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── SearchHostels.jsx
│   ├── routes/             # Route protection
│   │   └── ProtectedRoute.jsx
│   ├── services/           # API services
│   │   ├── adminService.js
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── bookingService.js
│   │   ├── hostelService.js
│   │   └── reviewService.js
│   ├── App.jsx             # Main app component
│   ├── index.css           # Global styles
│   └── main.jsx            # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Backend server running on http://localhost:5000

### Installation

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Configure environment:**
Create a `.env` file in the frontend directory:
```env
VITE_API_URL=http://localhost:5000/api
```

3. **Start development server:**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## API Integration

The frontend connects to the backend API through Axios. All API calls are centralized in the `services` directory:

- **api.js** - Base Axios configuration with interceptors
- **authService.js** - Authentication endpoints
- **hostelService.js** - Hostel and room management
- **bookingService.js** - Booking operations
- **reviewService.js** - Review management
- **adminService.js** - Admin operations

### Authentication

JWT tokens are stored in localStorage and automatically included in API requests via Axios interceptors.

## Routing

### Public Routes
- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/hostels` - Search hostels
- `/hostels/:id` - Hostel details

### Protected Routes (User)
- `/user/dashboard` - User dashboard

### Protected Routes (Owner)
- `/owner/dashboard` - Owner dashboard
- `/owner/add-hostel` - Add new hostel
- `/owner/manage-hostels` - Manage hostels
- `/owner/manage-rooms/:hostelId` - Manage rooms

### Protected Routes (Admin)
- `/admin/dashboard` - Admin dashboard
- `/admin/users` - Manage users
- `/admin/hostels` - Manage hostels
- `/admin/stats` - System statistics

## State Management

The application uses React Context API for global state management:

- **AuthContext** - User authentication state
  - `user` - Current user object
  - `loading` - Loading state
  - `login()` - Login function
  - `register()` - Registration function
  - `logout()` - Logout function
  - `isAuthenticated` - Boolean flag
  - `isUser`, `isOwner`, `isAdmin` - Role checks

## Styling

The application uses Tailwind CSS with custom utility classes defined in `index.css`:

- `btn-primary` - Primary button style
- `btn-secondary` - Secondary button style
- `btn-danger` - Danger button style
- `btn-success` - Success button style
- `input-field` - Input field style
- `card` - Card container style
- `badge-*` - Badge styles for status indicators

## Features Implementation

### Search and Filters
- City-based search
- Price range filtering
- Real-time results

### Booking System
- Date selection with validation
- Room availability checking
- Booking status tracking
- Cancel functionality

### Review System
- Star ratings (1-5)
- Comment validation
- User verification (must have booking)
- One review per user per hostel

### Admin Controls
- User approval workflow
- Hostel approval workflow
- System-wide statistics
- User management

## Error Handling

- API errors are caught and displayed to users
- Form validation with helpful messages
- 401 errors trigger automatic logout
- Network errors show user-friendly messages

## Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

### Hot Module Replacement
Vite provides instant HMR for fast development.

### Component Development
Components are organized by feature and reusability.

### Code Organization
- Keep components small and focused
- Use custom hooks for reusable logic
- Centralize API calls in services
- Use Context for global state

## Testing

To test the application:

1. Start the backend server
2. Start the frontend dev server
3. Register as different user types
4. Test role-based features

### Test Accounts

Create test accounts for each role:
- **User**: Register with role "user"
- **Owner**: Register with role "owner" (requires admin approval)
- **Admin**: Create manually in database

## Troubleshooting

### API Connection Issues
- Verify backend is running on port 5000
- Check VITE_API_URL in .env file
- Check browser console for CORS errors

### Authentication Issues
- Clear localStorage
- Check JWT token expiration
- Verify backend authentication endpoints

### Build Issues
- Clear node_modules and reinstall
- Check Node.js version
- Verify all dependencies are installed

## Performance Optimization

- Lazy loading for routes
- Image optimization
- Code splitting
- Memoization for expensive computations

## Security

- JWT tokens in localStorage
- Protected routes with role checking
- Input validation
- XSS protection via React
- CSRF protection via backend

## Future Enhancements

- Image upload for hostels
- Real-time notifications
- Chat system
- Payment integration
- Advanced search filters
- Map integration
- Email notifications
- PWA support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Hostel Management System.

## Support

For issues or questions:
- Check the backend README
- Review API documentation
- Check browser console for errors

---

Built with ❤️ using React and Tailwind CSS
