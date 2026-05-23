"use client";
import React, { useState, useEffect, useRef } from "react";
import VirtualKeyboard from "./VirtualKeyboard";
import { useMechanicalSound } from "../hooks/useMechanicalSound";

const FALLBACK_TEXTS = [
  "technology is nothing what's important is that you have a faith in people.",
  "success is not final failure is not fatal it is the courage to continue that counts.",
  "the only way to do great work is to love what you do every single day.",
  "in the middle of difficulty lies opportunity waiting to be discovered by you."
];

const TypingInterface = () => {
  const [text, setText] = useState("");
  const [aiFeedback, setAiFeedback] = useState("");
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  
  const [coachQuestion, setCoachQuestion] = useState("");
  const [coachAnswer, setCoachAnswer] = useState("");
  const [isAsking, setIsAsking] = useState(false);

  const playClick = useMechanicalSound();
  
  const inputRef = useRef(null);

  const handleAskCoach = async () => {
    if (!coachQuestion.trim()) return;
    setIsAsking(true);
    setCoachAnswer("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000"}/api/ai/ask-coach`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: coachQuestion })
      });
      const data = await res.json();
      setCoachAnswer(data.answer);
    } catch (e) {
      setCoachAnswer("Coach is currently offline or unreachable.");
    }
    setIsAsking(false);
  };

  const fetchPrompt = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000"}/api/ai/generate-practice`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
           userId: localStorage.getItem("typoUserId") || null,
           length: localStorage.getItem("typoLength") || "medium"
        })
      });
      const data = await res.json();
      setText(data.practiceText.toLowerCase());
      setAiFeedback(data.feedback);
    } catch (e) {
      // Fallback to random text if backend is offline
      setText(FALLBACK_TEXTS[Math.floor(Math.random() * FALLBACK_TEXTS.length)]);
      setAiFeedback("Backend offline. Setup your DB and Gemini key to get the AI Coach!");
    }
  };

  useEffect(() => {
    fetchPrompt();
  }, []);

  useEffect(() => {
    let interval = null;
    if (startTime && !isFinished) {
      interval = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        setTimeElapsed(elapsed);
        
        const wordsTyped = userInput.length / 5;
        const minutes = elapsed / 60;
        setWpm(Math.round(wordsTyped / minutes) || 0);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startTime, isFinished, userInput]);

  const handleChange = (e) => {
    if (isFinished) return;
    
    playClick();

    if (!startTime) {
      setStartTime(Date.now());
    }

    const value = e.target.value;
    setUserInput(value);

    let correctChars = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === text[i]) {
        correctChars++;
      }
    }
    const currentAcc = Math.round((correctChars / value.length) * 100) || 100;
    setAccuracy(currentAcc);

    if (value.length === text.length) {
      setIsFinished(true);
      
      // Calculate final accurate WPM based on exact ms elapsed
      const exactElapsed = (Date.now() - (startTime || Date.now())) / 1000;
      setTimeElapsed(exactElapsed);
      const finalWpm = Math.round((value.length / 5) / (exactElapsed / 60)) || 0;
      setWpm(finalWpm);
      
      submitStats(finalWpm, currentAcc, exactElapsed);
    }
  };

  const submitStats = async (finalWpm, finalAcc, finalTime) => {
    try {
      const token = localStorage.getItem("typoToken");
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000"}/api/typing/save`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({
          userId: localStorage.getItem("typoUserId") || null,
          wpm: finalWpm,
          accuracy: finalAcc,
          timeTyped: finalTime
        })
      });
    } catch (e) {
      console.log("Could not save stats.", e);
    }
  };

  const getCharClass = (char, index) => {
    if (index < userInput.length) {
      return userInput[index] === char ? "text-slate-300" : "text-red-500 bg-red-500/20";
    }
    if (index === userInput.length) {
      return "text-white bg-slate-700 animate-pulse border-l border-white";
    }
    return "text-slate-500";
  };

  const activeChar = !isFinished ? text[userInput.length] : null;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto p-4 min-h-[70vh]">
      
      {/* Stats Bar */}
      <div className="flex gap-8 mb-8 text-2xl font-mono text-slate-400">
        <div>WPM: <span className="text-white font-bold">{wpm}</span></div>
        <div>ACC: <span className="text-white font-bold">{accuracy}%</span></div>
        <div>TIME: <span className="text-white font-bold">{Math.floor(timeElapsed)}s</span></div>
      </div>

      {isFinished && (
        <div className="w-full flex flex-col md:flex-row gap-6 mb-8 transform transition-all animate-fade-in">
          
          {/* Final Results Block */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center">
                 <div className="text-4xl font-bold text-white mb-1">{wpm}</div>
                 <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Final WPM</div>
            </div>
            <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center">
                 <div className="text-4xl font-bold text-teal-400 mb-1">{accuracy}%</div>
                 <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Accuracy</div>
            </div>
            <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center col-span-2">
                 <div className="text-2xl font-bold text-slate-300 mb-1">{Math.floor(timeElapsed)}s</div>
                 <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Time Taken</div>
            </div>
          </div>

          {/* AI Coach Block */}
          <div className="flex-[2] bg-primary-500/10 border border-primary-500/30 p-6 rounded-2xl flex flex-col justify-center">
            <h3 className="text-xl font-bold text-primary-400 mb-2">🤖 AI Coach Insight</h3>
            <p className="text-slate-300 text-lg leading-relaxed">{aiFeedback}</p>
          </div>
          
        </div>
      )}

      {/* Typing Tracking Screen */}
      <div 
        className={`relative text-3xl sm:text-4xl leading-relaxed tracking-wide font-mono mb-16 select-none cursor-text w-full text-center ${isFinished ? 'opacity-50' : ''}`}
        onClick={() => inputRef.current?.focus()}
      >
        {text ? text.split("").map((char, i) => (
          <span key={i} className={`transition-colors duration-100 ${getCharClass(char, i)}`}>
            {char}
          </span>
        )) : <span className="text-slate-500 animate-pulse">Loading AI practice...</span>}
      </div>

      <input
        ref={inputRef}
        type="text"
        className="absolute opacity-0 pointer-events-none"
        value={userInput}
        onChange={handleChange}
        autoFocus
      />

      {/* Virtual Keyboard */}
      <VirtualKeyboard activeChar={activeChar} />

      {/* Restart/Next Test */}
      <div className="mt-12 flex gap-4">
        <button 
          className="px-8 py-3 font-bold rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
          onClick={() => {
            setUserInput("");
            setStartTime(null);
            setWpm(0);
            setAccuracy(100);
            setTimeElapsed(0);
            setIsFinished(false);
            fetchPrompt(); // Fetch new text!
            inputRef.current?.focus();
          }}
        >
          {isFinished ? "Next Practice →" : "Restart Test"}
        </button>
      </div>

      {/* Ask the Coach Section */}
      <div className="mt-16 w-full max-w-3xl bg-slate-800/30 border border-slate-700 p-6 rounded-2xl flex flex-col gap-4">
        <h3 className="text-xl font-bold text-primary-400">🧠 Ask the AI Coach</h3>
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="Ask for typing tips or custom exercises..." 
            value={coachQuestion}
            onChange={(e) => setCoachQuestion(e.target.value)}
            className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white outline-none focus:border-primary-500 transition-colors"
            onKeyDown={(e) => { if(e.key === 'Enter') handleAskCoach(); }}
          />
          <button 
            onClick={handleAskCoach}
            disabled={isAsking}
            className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all disabled:opacity-50"
          >
            {isAsking ? 'Thinking...' : 'Ask'}
          </button>
        </div>
        {coachAnswer && (
          <div className="mt-4 p-4 bg-primary-500/10 border border-primary-500/30 rounded-xl text-slate-300 whitespace-pre-wrap leading-relaxed shadow-inner">
            {coachAnswer}
          </div>
        )}
      </div>

    </div>
  );
};

export default TypingInterface;
