# Troubleshooting Guide

## Issue: Styles Not Loading (Black and White Page)

If you see the page without colors/styling, follow these steps:

### Solution 1: Restart Frontend Server

1. **Stop the frontend server** (Press `Ctrl + C` in the terminal)
2. **Clear the cache:**
   ```bash
   cd frontend
   rm -rf node_modules/.vite
   ```
3. **Restart the server:**
   ```bash
   npm run dev
   ```
4. **Hard refresh browser:** `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)

### Solution 2: Check Tailwind Configuration

Make sure `tailwind.config.js` exists and is configured:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Solution 3: Verify CSS Import

Check that `src/main.jsx` imports the CSS:

```jsx
import './index.css'
```

### Solution 4: Clear Browser Cache

1. Open DevTools (F12)
2. Right-click the refresh button
3. Select "Empty Cache and Hard Reload"

### Solution 5: Check Console for Errors

1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for any error messages
4. Share the errors if you need help

## Issue: "Module not found" Errors

### Solution: Reinstall Dependencies

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Issue: Login/Register Not Working

### Check:
1. Backend server is running on port 5000
2. Frontend `.env` file has correct API URL:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
3. Check browser console for API errors

## Issue: Images Not Uploading

### Check:
1. Cloudinary credentials are set in `backend/.env`
2. Backend server restarted after adding credentials
3. Check backend terminal for upload errors

## Quick Fixes

### Reset Everything
```bash
# Stop all servers (Ctrl + C)

# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
npm run dev

# Frontend (new terminal)
cd frontend
rm -rf node_modules package-lock.json node_modules/.vite
npm install
npm run dev
```

### Check Ports
```bash
# Check if ports are in use
netstat -ano | findstr :5000  # Backend
netstat -ano | findstr :3000  # Frontend
```

### Clear All Caches
1. Stop servers
2. Delete `node_modules` in both frontend and backend
3. Delete `.vite` folder in frontend
4. Clear browser cache
5. Reinstall and restart

## Common Issues

### 1. White/Unstyled Page
- **Cause**: CSS not loading
- **Fix**: Restart frontend server, hard refresh browser

### 2. API Errors
- **Cause**: Backend not running or wrong URL
- **Fix**: Check backend is on port 5000, verify `.env` file

### 3. Login Fails
- **Cause**: Wrong credentials or backend issue
- **Fix**: Check backend logs, verify MongoDB connection

### 4. Images Don't Show
- **Cause**: Cloudinary not configured
- **Fix**: Add Cloudinary credentials, restart backend

### 5. Mobile Menu Not Working
- **Cause**: JavaScript error
- **Fix**: Check browser console, refresh page

## Getting Help

If issues persist:

1. **Check browser console** (F12 → Console tab)
2. **Check backend terminal** for errors
3. **Check frontend terminal** for errors
4. **Verify all packages installed**: `npm list` in both folders
5. **Check Node version**: `node --version` (should be 14+)

## Contact

If you need help:
1. Share the error message from console
2. Share terminal output
3. Describe what you were trying to do
4. Include screenshots if possible
