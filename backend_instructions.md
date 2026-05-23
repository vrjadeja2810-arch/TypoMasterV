# Typo Master V - Backend & Database Setup Guide

To get all the real-time features, database saving, and AI working perfectly on your machine, please follow these steps:

## 1. Install MongoDB Locally
You need a running database to store Users and real-time Stats.
1. Download **MongoDB Community Server**: https://www.mongodb.com/try/download/community
2. Install it with the default settings (it will run in the background).
3. Download **MongoDB Compass** (usually comes with the installer) if you want a GUI to look at your database visually.

## 2. Set Up Your Environment Variables (.env)
You need to provide the Backend with a Gemini API key and a secret key for authentication.
1. Inside the `backend` folder (`d:\master typo V\backend`), create a new file specifically named exactly `.env`.
2. Inside that `.env` file, paste the following:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/typomasterv
JWT_SECRET=your_super_secret_jwt_key_12345
GEMINI_API_KEY=YOUR_ACTUAL_GEMINI_API_KEY_HERE
```

*(You can get a free Gemini API key from Google AI Studio: https://aistudio.google.com/app/apikey)*

## 3. Run the Backend and Frontend
Now that the database exists and your keys are set:

**Run Backend:**
Open a terminal in `d:\master typo V\backend` and run:
`npm start` (or `npx nodemon server.js` for auto-reloading)

**Run Frontend:**
Open a terminal in `d:\master typo V\frontend` and run:
`npm run dev`

That's it! Now when you Sign Up on the frontend, it will save to your local database instantly.
