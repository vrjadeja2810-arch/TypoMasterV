import React, { useState, useEffect } from 'react';

const Settings = () => {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [phraseLength, setPhraseLength] = useState('medium');

  useEffect(() => {
    setSoundEnabled(localStorage.getItem('typoSound') !== 'false');
    setPhraseLength(localStorage.getItem('typoLength') || 'medium');
  }, []);

  const handleSoundToggle = (val) => {
    setSoundEnabled(val);
    localStorage.setItem('typoSound', val);
  };

  const handleLengthChange = (val) => {
    setPhraseLength(val);
    localStorage.setItem('typoLength', val);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-slate-800/50 rounded-2xl border border-slate-700/50 mt-10">
      <h2 className="text-3xl font-bold text-white mb-8">Typing Settings</h2>
      
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-slate-300 mb-4">Mechanical Keyboard Sounds</h3>
        <div className="flex gap-4">
          <button 
            onClick={() => handleSoundToggle(true)}
            className={`px-6 py-2 rounded-xl border ${soundEnabled ? 'bg-primary-500 border-primary-500 text-white' : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white transition-colors'}`}
          >
            Sound On
          </button>
          <button 
            onClick={() => handleSoundToggle(false)}
            className={`px-6 py-2 rounded-xl border ${!soundEnabled ? 'bg-primary-500 border-primary-500 text-white' : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white transition-colors'}`}
          >
            Muted
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-slate-300 mb-4">AI Practice Phrase Length</h3>
        <div className="flex gap-4">
          <button 
            onClick={() => handleLengthChange('small')}
            className={`flex-1 py-3 rounded-xl border ${phraseLength === 'small' ? 'bg-primary-500 border-primary-500 text-white' : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white transition-colors'}`}
          >
            <div className="font-bold">Small</div>
            <div className="text-xs opacity-70 mt-1">1-2 Lines</div>
          </button>
          <button 
            onClick={() => handleLengthChange('medium')}
            className={`flex-1 py-3 rounded-xl border ${phraseLength === 'medium' ? 'bg-primary-500 border-primary-500 text-white' : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white transition-colors'}`}
          >
            <div className="font-bold">Medium</div>
            <div className="text-xs opacity-70 mt-1">3-4 Lines</div>
          </button>
          <button 
            onClick={() => handleLengthChange('large')}
            className={`flex-1 py-3 rounded-xl border ${phraseLength === 'large' ? 'bg-primary-500 border-primary-500 text-white' : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white transition-colors'}`}
          >
            <div className="font-bold">Large</div>
            <div className="text-xs opacity-70 mt-1">5-6 Lines</div>
          </button>
        </div>
      </div>
      
      <div className="mt-10 p-4 bg-primary-500/10 border border-primary-500/20 rounded-lg text-primary-200 text-sm">
        Changes to these settings will instantly apply to your very next practice phrase!
      </div>
    </div>
  );
};

export default Settings;
