require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Routes
app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/typing", require("./src/routes/typing"));
app.use("/api/ai", require("./src/routes/ai"));

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/typomasterv")
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

module.exports = app;
