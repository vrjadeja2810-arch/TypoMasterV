const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const ErrorLog = require("../models/ErrorLog");

let ai;
try {
  ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
} catch (error) {
  console.log("Gemini API Key not set. Running in mock AI mode.");
}

router.post("/generate-practice", async (req, res) => {
  try {
    const { userId } = req.body;
    let missedLetters = ['p', 'x', ';'];
    let missedWords = ['receive', 'necessary'];

    if (userId) {
      const log = await ErrorLog.findOne({ userId });
      if (log) {
        missedLetters = Array.from(log.frequentMissedLetters.keys()).slice(0, 5);
        missedWords = Array.from(log.missedWords.keys()).slice(0, 3);
      }
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        practiceText: "The quick brown fox jumps over the lazy dog. Please set your Gemini API key in the backend .env to generate dynamic texts.",
        feedback: "Focus on your accuracy with the letter 'p'. Ensure your right pinky is positioned over it."
      });
    }

    const length = req.body.length || 'medium';
    let lengthPrompt = "40-50 word typing test paragraph";
    if (length === "small") lengthPrompt = "very short 1-2 line typing test snippet (about 15-25 words)";
    if (length === "large") lengthPrompt = "long 5-6 line typing test paragraph (about 80-100 words)";

    const prompt = `You are an expert typing coach. 
The student struggles with these specific letters: ${missedLetters.join(', ')} 
and these specific words: ${missedWords.join(', ')}.

Task 1: Generate a ${lengthPrompt} that heavily features these weak letters and words so they can practice them. DO NOT include any markdown, just pure text for typing.
Task 2: Provide a 1-sentence highly specific feedback tip about proper 10-finger placement to avoid missing these letters (e.g. mention the exact finger like right pinky, left ring finger, etc).

Return your response EXCLUSIVELY as a JSON object with two keys:
{"practiceText": "...", "feedback": "..."}`;

    const model = ai.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const output = JSON.parse(text);

    return res.json({
      practiceText: output.practiceText,
      feedback: output.feedback,
    });
    
  } catch (err) {
    console.error("AI Generation Error:", err);
    res.status(500).json({ error: "Failed to generate practice prompt" });
  }
});

router.post("/ask-coach", async (req, res) => {
  try {
    const { question } = req.body;
    if (!process.env.GEMINI_API_KEY) {
      return res.json({ answer: "Please add your Gemini API key to ask questions." });
    }

    const prompt = `You are a strict typing coach. Answer this question: "${question}". 
ONLY answer if it is related to typing practice, keyboards, WPM, or typing technique. 
If it is entirely unrelated, respond EXACTLY with: "I am a typing coach, not your personal assistant!"`;

    const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;

    res.json({ answer: response.text() });
  } catch (err) {
    console.error("Ask Coach Error:", err);
    res.status(500).json({ error: "Coach is currently offline." });
  }
});

module.exports = router;
