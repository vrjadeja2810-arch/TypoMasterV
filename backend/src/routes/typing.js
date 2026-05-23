const express = require("express");
const router = express.Router();
const Stats = require("../models/Stats");
const ErrorLog = require("../models/ErrorLog");

// Save typing session stats and update mistake tracking
router.post("/save", async (req, res) => {
  try {
    const { userId, wpm, accuracy, timeTyped, missedCharacters, missedFullWords } = req.body;
    
    if (!userId) {
      return res.status(401).json({ message: "User not logged in." });
    }

    // 1. Update general stats
    let userStats = await Stats.findOne({ userId });
    if (!userStats) {
      userStats = new Stats({ userId });
    }

    userStats.history.push({ wpm, accuracy, time: timeTyped });
    userStats.testsCompleted += 1;
    userStats.totalTimeTyped += timeTyped;
    userStats.topSpeed = Math.max(userStats.topSpeed, wpm);
    
    // Re-calculate averages
    const totalWpm = userStats.history.reduce((acc, test) => acc + test.wpm, 0);
    const totalAcc = userStats.history.reduce((acc, test) => acc + test.accuracy, 0);
    userStats.averageWpm = totalWpm / userStats.testsCompleted;
    userStats.averageAccuracy = totalAcc / userStats.testsCompleted;

    await userStats.save();

    // 2. Update error tracking for ai analysis
    let errorLog = await ErrorLog.findOne({ userId });
    if (!errorLog) {
      errorLog = new ErrorLog({ userId });
    }

    // Increment frequencies
    (missedCharacters || []).forEach(char => {
      const current = errorLog.frequentMissedLetters.get(char) || 0;
      errorLog.frequentMissedLetters.set(char, current + 1);
    });

    (missedFullWords || []).forEach(word => {
      const current = errorLog.missedWords.get(word) || 0;
      errorLog.missedWords.set(word, current + 1);
    });

    await errorLog.save();

    res.json({ message: "Typing stats and error log saved successfully.", stats: userStats });
    
  } catch (error) {
    console.error("Save stats error:", error);
    res.status(500).json({ error: "Failed to save stats." });
  }
});

// Fetch Leaderboard
router.get("/leaderboard", async (req, res) => {
  try {
    // Sort by top speed descending
    const leaderboard = await Stats.find()
      .populate('userId', 'username')
      .sort({ topSpeed: -1 })
      .limit(10);
      
    res.json(leaderboard);
  } catch (error) {
    console.error("Leaderboard error:", error);
    res.status(500).json({ error: "Failed to fetch leaderboard." });
  }
});

// Fetch Personal Stats
router.get("/mystats", async (req, res) => {
  try {
    const userId = req.headers.userid;
    if (!userId) return res.status(401).json({ message: "Not logged in." });

    const stats = await Stats.findOne({ userId });
    const errorLog = await ErrorLog.findOne({ userId });

    res.json({ stats, errorLog });
  } catch (error) {
    console.error("Fetch stats error:", error);
    res.status(500).json({ error: "Failed to fetch user stats." });
  }
});

module.exports = router;
