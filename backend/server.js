require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Root Route to test if server is running
app.get("/", (req, res) => {
  res.send("TypoMasterV Backend API is running!");
});

app.get("/api/debug", (req, res) => {
  res.json({
    hasMongoURI: !!process.env.MONGODB_URI,
    mongoURIStart: process.env.MONGODB_URI ? process.env.MONGODB_URI.substring(0, 15) + "..." : "NOT SET",
    mongoConnectionState: mongoose.connection.readyState,
    nodeEnv: process.env.NODE_ENV
  });
});

// Connect to MongoDB (Serverless Friendly Pattern)
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/typomasterv";
let isConnected = false;

app.use(async (req, res, next) => {
  // If already connected, proceed to the route
  if (isConnected || mongoose.connection.readyState === 1) {
    isConnected = true;
    return next();
  }

  try {
    // Try to connect, fail fast (5 seconds) if it can't connect
    const db = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000
    });
    isConnected = db.connections[0].readyState === 1;
    console.log("Connected to MongoDB successfully");
    next();
  } catch (error) {
    console.error("MongoDB Serverless Connection Error:", error);
    // Return the actual error message so the frontend/user can see what failed
    return res.status(500).json({ 
      message: "Database connection failed", 
      error: error.message 
    });
  }
});

// Routes
app.use("/api/auth", require("./src/routes/auth"));

app.use("/api/typing", require("./src/routes/typing"));
app.use("/api/ai", require("./src/routes/ai"));

// Only start the Express server if we are not running on Vercel
// Vercel serverless functions will simply export the app
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
