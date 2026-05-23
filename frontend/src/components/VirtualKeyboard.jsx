import React from "react";

const KB_ROWS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
  [" "]
];

const FINGER_MAP = {
  // Left Pinky
  "q": "pinky-l", "a": "pinky-l", "z": "pinky-l", "1": "pinky-l", "2": "pinky-l",
  // Left Ring
  "w": "ring-l", "s": "ring-l", "x": "ring-l", "3": "ring-l",
  // Left Middle
  "e": "middle-l", "d": "middle-l", "c": "middle-l", "4": "middle-l",
  // Left Index
  "r": "index-l", "f": "index-l", "v": "index-l", "t": "index-l", "g": "index-l", "b": "index-l", "5": "index-l", "6": "index-l",
  // Right Index
  "y": "index-r", "h": "index-r", "n": "index-r", "u": "index-r", "j": "index-r", "m": "index-r", "7": "index-r", "8": "index-r",
  // Right Middle
  "i": "middle-r", "k": "middle-r", ",": "middle-r", "9": "middle-r",
  // Right Ring
  "o": "ring-r", "l": "ring-r", ".": "ring-r", "0": "ring-r",
  // Right Pinky
  "p": "pinky-r", ";": "pinky-r", "/": "pinky-r", "-": "pinky-r", "=": "pinky-r", "[": "pinky-r", "]": "pinky-r", "'": "pinky-r",
  // Thumbs
  " ": "thumb"
};

const FINGER_COLORS = {
  "pinky-l": "#ec4899", // Pink
  "ring-l": "#f97316",  // Orange
  "middle-l": "#10b981",// Emerald
  "index-l": "#06b6d4", // Cyan
  "thumb": "#6366f1",   // Indigo
  "index-r": "#06b6d4", // Cyan
  "middle-r": "#10b981",// Emerald
  "ring-r": "#f97316",  // Orange
  "pinky-r": "#ec4899"  // Pink
};

const LEFT_HAND = [
  { id: "pinky-l", height: "h-20", baseOffset: "mt-8" },
  { id: "ring-l", height: "h-24", baseOffset: "mt-4" },
  { id: "middle-l", height: "h-28", baseOffset: "mt-0" },
  { id: "index-l", height: "h-24", baseOffset: "mt-4" },
  { id: "thumb", height: "h-16", baseOffset: "mt-20 ml-2 rotate-12" }
];

const RIGHT_HAND = [
  { id: "thumb", height: "h-16", baseOffset: "mt-20 mr-2 -rotate-12" },
  { id: "index-r", height: "h-24", baseOffset: "mt-4" },
  { id: "middle-r", height: "h-28", baseOffset: "mt-0" },
  { id: "ring-r", height: "h-24", baseOffset: "mt-4" },
  { id: "pinky-r", height: "h-20", baseOffset: "mt-8" }
];

const HandVisualizer = ({ activeFinger }) => {
  const renderFinger = (finger) => {
    const isActive = activeFinger === finger.id || (activeFinger === "thumb" && finger.id === "thumb");
    const color = FINGER_COLORS[finger.id] || "#6366f1";
    
    return (
      <div 
        key={finger.id}
        className={`relative w-8 ${finger.height} ${finger.baseOffset} rounded-full bg-slate-800 border-2 transition-all duration-200 overflow-hidden ${isActive ? 'scale-105 z-10' : 'opacity-80'}`}
        style={{
          borderColor: isActive ? color : '#334155',
          boxShadow: isActive ? `0 0 20px ${color}80` : 'none'
        }}
      >
        {/* The Nail */}
        <div 
          className="w-full h-8 absolute top-0 left-0 transition-opacity duration-200"
          style={{ 
            backgroundColor: color,
            opacity: isActive ? 1 : 0.6
          }} 
        />
        {/* Dark overlay to shape the nail */}
        <div className="w-full h-full absolute top-6 bg-slate-800 rounded-t-xl" />
      </div>
    );
  };

  return (
    <div className="flex justify-center gap-16 mt-8">
      {/* Left Palm Area */}
      <div className="flex gap-1 items-start">
        {LEFT_HAND.map(renderFinger)}
      </div>
      
      {/* Right Palm Area */}
      <div className="flex gap-1 items-start">
        {RIGHT_HAND.map(renderFinger)}
      </div>
    </div>
  );
};

const VirtualKeyboard = ({ activeChar }) => {
  const charLower = activeChar?.toLowerCase() || "";
  const targetFingerCode = FINGER_MAP[charLower] || "default";
  
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mt-2 transition-opacity hover:opacity-100">
      
      {/* 
        Moved Keyboard up by removing mt-8 from the container (changed to mt-2) 
        and placing the hands below the keyboard.
      */}
      <div className="flex flex-col items-center gap-2">
        {KB_ROWS.map((row, r_idx) => (
          <div key={r_idx} className="flex gap-2 justify-center w-full">
            {row.map((key) => {
              const isActive = charLower === key;
              const fingerMapKey = FINGER_MAP[key] || "default";
              const keyColor = FINGER_COLORS[fingerMapKey] || "#475569";
              const widthClass = key === " " ? "w-96" : "w-12 sm:w-14";
              
              let style = {};
              let baseClass = "bg-slate-800 text-slate-300 border-slate-900";
              
              if (isActive) {
                // When active, key completely matches the target finger's nail color
                style = {
                  backgroundColor: keyColor,
                  color: "#ffffff",
                  borderColor: keyColor,
                  boxShadow: `0 0 20px ${keyColor}CC`
                };
                baseClass = "font-bold text-white z-10 scale-105";
              } else {
                // Dimmer base state, slight text hue to match finger mapping intuitively
                style = {
                  color: `${keyColor}80`  // 50% opacity text of the mapped color
                };
              }

              return (
                <div
                  key={key}
                  className={`h-12 sm:h-14 flex items-center justify-center rounded-xl text-lg sm:text-xl uppercase transition-all duration-150 border-b-4 ${widthClass} ${baseClass}`}
                  style={style}
                >
                  {key === " " ? "Space" : key}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Palms & Fingers display mapping exactly to the keys */}
      <HandVisualizer activeFinger={targetFingerCode} />

    </div>
  );
};

export default VirtualKeyboard;
