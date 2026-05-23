require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = ai.getGenerativeModel({ model: "gemini-1.5-pro" }); 
// Let's try 1.5-pro first, maybe 1.5-flash is gone. Wait, I'll test gemini-1.5-flash-latest.
// Actually I'll test both.
model.generateContent("hello").then(r => console.log("SUCCESS:", r.response.text())).catch(e => console.error("RAW ERROR:", e));
