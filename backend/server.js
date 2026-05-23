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

// Routes
app.use("/api/auth", require("./src/routes/auth"));

app.use("/api/typing", require("./src/routes/typing"));
app.use("/api/ai", require("./src/routes/ai"));

// Connect to MongoDB
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/typomasterv";

mongoose
  .connect(mongoURI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Only start the Express server if we are not running on Vercel
// Vercel serverless functions will simply export the app
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
