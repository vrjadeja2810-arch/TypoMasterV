import React, { useState } from 'react';

const AuthModal = ({ onLoginSuccess, onClose }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isRegister && password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    const endpoint = isRegister ? "/register" : "/login";
    const payload = { username, password };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000"}/api/auth${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("typoToken", data.token);
        localStorage.setItem("typoUserId", data._id);
        localStorage.setItem("typoUsername", data.username);
        onLoginSuccess(data);
      } else {
        setError(data.message || "Authentication failed");
      }
    } catch (err) {
      setError("Server is offline. Please start the backend.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-800 border border-slate-700 w-full max-w-md p-8 rounded-2xl shadow-2xl relative">
        {onClose && (
          <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">✕</button>
        )}
        
        <h2 className="text-3xl font-bold text-white mb-2">{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="text-slate-400 mb-6">
          {isRegister ? 'Track your typing stats and get AI coaching.' : 'Login to save your typing sessions.'}
        </p>

        {error && <div className="p-3 mb-4 text-sm text-red-300 bg-red-900/40 border border-red-500/50 rounded-lg">{error}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="Username" 
            value={username} onChange={e => setUsername(e.target.value)}
            className="px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white outline-none focus:border-primary-500 transition-colors"
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} onChange={e => setPassword(e.target.value)}
            className="px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white outline-none focus:border-primary-500 transition-colors"
            required 
          />
          {isRegister && (
            <input 
              type="password" 
              placeholder="Confirm Password" 
              value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
              className="px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white outline-none focus:border-primary-500 transition-colors"
              required 
            />
          )}

          <button type="submit" className="mt-2 w-full py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-primary-500/50">
            {isRegister ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          <button 
            type="button"
            onClick={() => { setIsRegister(!isRegister); setError(""); }} 
            className="text-primary-400 font-bold hover:text-primary-300"
          >
            {isRegister ? 'Login Instead' : 'Sign Up Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
