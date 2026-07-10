# Photo Upload Setup Guide

## Overview
Photo upload functionality has been added to your hostel management system using Cloudinary (a free cloud-based image hosting service).

## Setup Steps

### 1. Create Cloudinary Account (Free)

1. Go to https://cloudinary.com
2. Click "Sign Up" (it's FREE)
3. Create an account with your email
4. Verify your email

### 2. Get Cloudinary Credentials

After logging in to Cloudinary:

1. Go to Dashboard (https://console.cloudinary.com/)
2. You'll see your credentials:
   - **Cloud Name**: (e.g., "dxyz123abc")
   - **API Key**: (e.g., "123456789012345")
   - **API Secret**: (click "Show" to reveal)

### 3. Configure Backend

1. Open `backend/.env` file
2. Replace the placeholder values with your Cloudinary credentials:

```env
CLOUDINARY_CLOUD_NAME=your_actual_cloud_name
CLOUDINARY_API_KEY=your_actual_api_key
CLOUDINARY_API_SECRET=your_actual_api_secret
```

Example:
```env
CLOUDINARY_CLOUD_NAME=dxyz123abc
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz123456
```

### 4. Install Required Packages

Open terminal in the backend folder and run:

```bash
cd backend
npm install cloudinary multer multer-storage-cloudinary
```

### 5. Restart Backend Server

Stop the backend server (Ctrl+C) and restart it:

```bash
npm run dev
```

### 6. Test Photo Upload

1. Login as a hostel owner
2. Go to "Add Hostel"
3. Fill in the hostel details
4. Click on the image upload field
5. Select up to 5 images
6. Images will upload automatically
7. You'll see thumbnails of uploaded images
8. Click the X button to remove any image
9. Submit the form

## Features

✅ Upload up to 5 images per hostel
✅ Automatic image optimization (resized to 1200x800)
✅ Supported formats: JPG, JPEG, PNG, WEBP
✅ Maximum file size: 5MB per image
✅ Preview uploaded images before submitting
✅ Remove images before submitting
✅ Images stored securely on Cloudinary CDN

## How It Works

1. **User selects images** → Files are sent to backend
2. **Backend uploads to Cloudinary** → Images are optimized and stored
3. **Cloudinary returns URLs** → URLs are saved in MongoDB
4. **Images display on frontend** → Fast loading from Cloudinary CDN

## Cloudinary Free Tier Limits

- ✅ 25 GB storage
- ✅ 25 GB bandwidth per month
- ✅ Unlimited transformations
- ✅ Perfect for development and small projects

## Troubleshooting

### Error: "Cloudinary credentials not configured"
**Solution**: Make sure you've added the credentials to `.env` and restarted the server

### Error: "Failed to upload images"
**Solution**: 
1. Check your Cloudinary credentials are correct
2. Verify your internet connection
3. Check file size is under 5MB
4. Ensure file is an image format (jpg, png, etc.)

### Images not showing
**Solution**:
1. Check browser console for errors
2. Verify the image URLs are saved in the database
3. Check Cloudinary dashboard to see if images were uploaded

### Upload is slow
**Solution**: This is normal for the first upload. Cloudinary optimizes images which takes a few seconds.

## Alternative: Use Image URLs (No Setup Required)

If you don't want to set up Cloudinary right now, you can use direct image URLs:

1. Upload images to any free image hosting service:
   - https://imgur.com
   - https://imgbb.com
   - https://postimages.org

2. Get the direct image URL

3. In the "Add Hostel" form, you can manually add image URLs to the `images` array in the code (temporary solution)

## File Structure

New files added:
```
backend/
├── config/
│   └── cloudinary.js          # Cloudinary configuration
├── routes/
│   └── uploadRoutes.js        # Upload API endpoints
└── .env                       # Add Cloudinary credentials here

frontend/
└── src/
    └── owner/
        └── AddHostel.jsx      # Updated with image upload UI
```

## API Endpoints

### Upload Single Image
```http
POST /api/upload/single
Authorization: Bearer {token}
Content-Type: multipart/form-data

Body: FormData with 'image' field
```

### Upload Multiple Images
```http
POST /api/upload/multiple
Authorization: Bearer {token}
Content-Type: multipart/form-data

Body: FormData with 'images' field (max 5)
```

## Next Steps

1. ✅ Create Cloudinary account
2. ✅ Get credentials
3. ✅ Update .env file
4. ✅ Install packages
5. ✅ Restart server
6. ✅ Test upload

## Support

If you face any issues:
1. Check the backend terminal for error messages
2. Check browser console for frontend errors
3. Verify Cloudinary credentials are correct
4. Make sure packages are installed

---

**Congratulations!** Your hostel management system now supports photo uploads! 📸
