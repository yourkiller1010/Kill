'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Activity } from 'lucide-react';

export default function LoadTestPanel() {
  const [url, setUrl] = useState('');
  const [time, setTime] = useState('');
  const [concurrency, setConcurrency] = useState(1);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const startTest = () => {
    if (!url || !time) return;
    setRunning(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setRunning(false);
          return 100;
        }
        return p + 1;
      });
    }, time * 10);
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="glass p-10 rounded-3xl max-w-4xl mx-auto"
    >
      <h2 className="text-4xl font-bold gradient-text mb-8 text-center">Launch Load Test</h2>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm mb-2 text-gray-300">Target URL</label>
          <input
            type="text"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-5 py-4 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm mb-2 text-gray-300">Duration (seconds)</label>
          <input
            type="number"
            value={time}
            onChange={e => setTime(e.target.value)}
            placeholder="1800"
            className="w-full px-5 py-4 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-sm mb-2 text-gray-300">Concurrency Level: {concurrency}</label>
        <input
          type="range"
          min="1"
          max="10"
          value={concurrency}
          onChange={e => setConcurrency(e.target.value)}
          className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {running && (
        <div className="mb-6">
          <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-green-400 to-blue-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-center mt-2">{progress}% Complete</p>
        </div>
      )}

      <button
        onClick={startTest}
        disabled={running}
        className="w-full py-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg disabled:opacity-50 animate-pulse-glow"
      >
        {running ? 'Testing in Progress...' : 'Launch Storm'}
      </button>

      <div className="flex justify-around mt-8 text-sm">
        <div className="flex items-center gap-2"><Zap className="text-yellow-400" /> High Power</div>
        <div className="flex items-center gap-2"><Shield className="text-green-400" /> Verified Only</div>
        <div className="flex items-center gap-2"><Activity className="text-blue-400" /> Real-time Stats</div>
      </div>
    </motion.div>
  );
}