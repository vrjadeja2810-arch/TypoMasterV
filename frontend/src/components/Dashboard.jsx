import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const userId = localStorage.getItem("typoUserId");
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000"}/api/typing/mystats`, {
          headers: { userid: userId } // Passed identically to the new backend route
        });
        const result = await res.json();
        if (result.stats || result.errorLog) {
          setData(result);
        }
      } catch (err) {
        console.error("Failed to fetch live stats", err);
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div className="text-white mt-10 p-6">Loading Live Stats...</div>;
  }

  if (!data || !data.stats) {
    return (
      <div className="w-full max-w-5xl mx-auto p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 mt-10 text-center text-slate-300">
        <h2 className="text-2xl font-bold mb-2">No Stats Found</h2>
        <p>Take a typing test while logged in to generate your first live data points!</p>
      </div>
    );
  }

  // Convert exact test history Array to Graph Data
  const graphData = data.stats.history.map((test, index) => ({
    name: `Test ${index + 1}`,
    wpm: test.wpm,
    accuracy: test.accuracy
  }));

  // Parse error frequences to show explicitly
  const weakKeys = data.errorLog && data.errorLog.frequentMissedLetters 
    ? Object.keys(data.errorLog.frequentMissedLetters).slice(0, 5).join(", ") 
    : "None tracked yet";

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-md mt-10">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Live Progress Dashboard</h2>
        <p className="text-slate-400">Tracking real database logs mapped precisely to your typing speeds over time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm font-medium mb-1">Average WPM</div>
          <div className="text-4xl font-bold text-primary-400">{Math.round(data.stats.averageWpm) || 0}</div>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm font-medium mb-1">Top Speed</div>
          <div className="text-4xl font-bold text-white">{data.stats.topSpeed || 0} <span className="text-lg text-slate-500">WPM</span></div>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm font-medium mb-1">Average Accuracy</div>
          <div className="text-4xl font-bold text-teal-400">{Math.round(data.stats.averageAccuracy) || 0}%</div>
        </div>
      </div>

      {graphData.length > 0 && (
        <div className="bg-slate-800 p-8 rounded-xl border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-6">WPM & Accuracy Trajectory (Live DB Fetch)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={graphData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis yAxisId="left" stroke="#8b5cf6" />
                <YAxis yAxisId="right" orientation="right" stroke="#2dd4bf" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line yAxisId="left" type="monotone" dataKey="wpm" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                <Line yAxisId="right" type="monotone" dataKey="accuracy" stroke="#2dd4bf" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
      
      <div className="mt-8 bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h3 className="text-xl font-semibold text-white mb-4">Error Analytics Profile</h3>
        <div className="text-slate-300">
          <p className="mb-2"><span className="text-red-400 font-bold">Frequently Missed Keys:</span> {weakKeys}</p>
          <div className="p-4 bg-primary-500/10 border border-primary-500/20 rounded-lg text-primary-200">
            <strong>System:</strong> "The backend is tracking your missed key combinations. Your future AI-generated phrases are actively prioritizing these weak keys to build your muscle memory."
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
