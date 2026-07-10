# Quick Photo Upload Setup (5 Minutes)

## Step 1: Create Free Cloudinary Account

1. Go to: https://cloudinary.com
2. Click "Sign Up" (FREE forever)
3. Verify your email

## Step 2: Get Your Credentials

1. Login to Cloudinary Dashboard: https://console.cloudinary.com/
2. Copy these 3 values:
   - **Cloud Name**
   - **API Key**
   - **API Secret** (click "Show" to reveal)

## Step 3: Update Backend Configuration

Open `backend/.env` file and replace:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here
```

With your actual values from Step 2.

## Step 4: Restart Backend Server

Stop the backend (Ctrl+C) and restart:

```bash
cd backend
npm run dev
```

## Step 5: Test It!

1. Login as hostel owner
2. Go to "Add Hostel"
3. Fill in details
4. Click image upload field
5. Select up to 5 photos
6. Watch them upload automatically!
7. Submit the form

## ✅ Done!

Your hostel management system now supports photo uploads!

- Max 5 images per hostel
- Automatic optimization
- Fast CDN delivery
- 25GB free storage

---

**Note**: Packages are already installed. Just add your Cloudinary credentials and restart!
