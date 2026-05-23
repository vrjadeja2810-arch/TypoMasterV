"use client";
import { useState, useEffect } from "react";
import TypingInterface from "@/components/TypingInterface";
import Dashboard from "@/components/Dashboard";
import AuthModal from "@/components/AuthModal";
import Settings from "@/components/Settings";

export default function Home() {
  const [activeTab, setActiveTab] = useState("test");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("typoToken");
    const username = localStorage.getItem("typoUsername");
    if (token && username) {
      setUser({ username });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("typoToken");
    localStorage.removeItem("typoUserId");
    localStorage.removeItem("typoUsername");
    setUser(null);
  };

  const changeTheme = (hex) => {
    document.documentElement.style.setProperty('--color-primary-500', hex);
    document.documentElement.style.setProperty('--color-primary-600', hex);
  };

  return (
    <main className="min-h-screen bg-[#1e1e2e] text-slate-300 font-sans selection:bg-primary-500 selection:text-white flex flex-col items-center pt-8 px-8 pb-4">
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)} 
          onLoginSuccess={(userData) => {
            setUser({ username: userData.username });
            setShowAuthModal(false);
          }} 
        />
      )}

      {/* Header */}
      <header className="w-full max-w-5xl flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-white font-bold text-xl transition-colors">V</div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Typo Master V</h1>
          <div className="flex gap-2 ml-6">
            <button onClick={() => changeTheme('#8b5cf6')} className="w-4 h-4 rounded-full bg-[#8b5cf6] cursor-pointer ring-2 ring-transparent hover:ring-white transition-all"></button>
            <button onClick={() => changeTheme('#10b981')} className="w-4 h-4 rounded-full bg-[#10b981] cursor-pointer ring-2 ring-transparent hover:ring-white transition-all"></button>
            <button onClick={() => changeTheme('#f43f5e')} className="w-4 h-4 rounded-full bg-[#f43f5e] cursor-pointer ring-2 ring-transparent hover:ring-white transition-all"></button>
            <button onClick={() => changeTheme('#3b82f6')} className="w-4 h-4 rounded-full bg-[#3b82f6] cursor-pointer ring-2 ring-transparent hover:ring-white transition-all"></button>
          </div>
        </div>
        <nav className="flex gap-6 items-center text-sm font-medium">
          <button 
            onClick={() => setActiveTab("test")}
            className={`transition-colors ${activeTab === 'test' ? 'text-white border-b-2 border-primary-500 pb-1' : 'hover:text-white pb-1 border-b-2 border-transparent'}`}
          >
            Typing Test
          </button>
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={`transition-colors ${activeTab === 'dashboard' ? 'text-white border-b-2 border-primary-500 pb-1' : 'hover:text-white pb-1 border-b-2 border-transparent'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab("settings")}
            className={`transition-colors ${activeTab === 'settings' ? 'text-white border-b-2 border-primary-500 pb-1' : 'hover:text-white pb-1 border-b-2 border-transparent'}`}
          >
            Settings
          </button>
          
          <div className="w-px h-4 bg-slate-700 mx-2"></div>
          
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-primary-400 font-bold">{user.username}</span>
              <button onClick={handleLogout} className="text-slate-500 hover:text-red-400 transition-colors">Logout</button>
            </div>
          ) : (
            <button 
              onClick={() => setShowAuthModal(true)}
              className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-1.5 rounded-full transition-colors"
            >
              Sign In
            </button>
          )}
        </nav>
      </header>

      {/* Main Area */}
      <div className="flex-1 w-full max-w-5xl flex flex-col items-center">
        {activeTab === "test" && <TypingInterface />}
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "settings" && <Settings />}
      </div>

      {/* Footer */}
      <footer className="w-full max-w-5xl mt-auto pt-10 text-center text-xs text-slate-600 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="/logo.jpg" alt="JVR Productions 28" className="h-8 object-contain rounded-md" onError={(e) => { e.target.style.display = 'none'; }} />
          <span className="font-bold text-slate-400">&copy; 2026 JVR Productions 28.</span>
        </div>
        <div className="flex gap-4">
          <span>AI Engine: Gemini</span>
        </div>
      </footer>
    </main>
  );
}
