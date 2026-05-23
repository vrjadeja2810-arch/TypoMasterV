const mongoose = require("mongoose");

const statsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  averageWpm: { type: Number, default: 0 },
  topSpeed: { type: Number, default: 0 },
  averageAccuracy: { type: Number, default: 0 },
  totalTimeTyped: { type: Number, default: 0 }, // in seconds
  testsCompleted: { type: Number, default: 0 },
  history: [
    {
      wpm: Number,
      accuracy: Number,
      time: Number,
      date: { type: Date, default: Date.now },
    },
  ],
});

module.exports = mongoose.model("Stats", statsSchema);
