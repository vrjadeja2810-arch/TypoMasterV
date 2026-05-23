const mongoose = require("mongoose");

const errorLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  frequentMissedLetters: {
    type: Map,
    of: Number, // Example: { 'p': 10, 'q': 5 }
    default: {},
  },
  missedWords: {
    type: Map,
    of: Number, // Example: { 'receive': 3, 'their': 2 }
    default: {},
  },
  lastUpdated: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ErrorLog", errorLogSchema);
