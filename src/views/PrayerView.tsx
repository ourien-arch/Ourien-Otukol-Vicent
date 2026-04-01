import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Square, Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const PrayerView: React.FC = () => {
  const { prayerRequests, addPrayerRequest, togglePrayerRequest, deletePrayerRequest } = useAppContext();
  const [newRequest, setNewRequest] = useState('');
  
  // Timer state
  const [duration, setDuration] = useState(5 * 60); // Default 5 mins
  const [timeLeft, setTimeLeft] = useState(5 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleStop = () => {
    setIsRunning(false);
    setTimeLeft(duration);
  };

  const handleSetTime = (mins: number) => {
    setDuration(mins * 60);
    setTimeLeft(mins * 60);
    setIsRunning(false);
  };

  const handleAddRequest = (e?: React.SyntheticEvent) => {
    if (e) e.preventDefault();
    if (newRequest.trim()) {
      addPrayerRequest(newRequest.trim());
      setNewRequest('');
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progress = 1 - timeLeft / duration;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="flex flex-col h-full pb-20 md:pb-6 p-4 overflow-y-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Prayer</h1>

      {/* Timer Section */}
      <div className="flex flex-col items-center mb-12">
        <div className="relative w-64 h-64 flex items-center justify-center mb-6">
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 256 256">
            <circle
              cx="128"
              cy="128"
              r="120"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="opacity-10"
            />
            <motion.circle
              cx="128"
              cy="128"
              r="120"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              className="text-blue-500"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "linear" }}
            />
          </svg>
          <div className="text-5xl font-mono font-bold tracking-tighter">
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          {!isRunning ? (
            <button onClick={handleStart} className="p-4 bg-blue-600 text-white rounded-full shadow-lg hover:scale-105 transition-transform">
              <Play size={24} className="ml-1" />
            </button>
          ) : (
            <button onClick={handlePause} className="p-4 bg-yellow-500 text-white rounded-full shadow-lg hover:scale-105 transition-transform">
              <Pause size={24} />
            </button>
          )}
          <button onClick={handleStop} className="p-4 bg-red-500 text-white rounded-full shadow-lg hover:scale-105 transition-transform">
            <Square size={24} />
          </button>
        </div>

        <div className="flex gap-2 bg-black/5 p-1 rounded-xl">
          {[1, 5, 10, 15, 30].map(mins => (
            <button
              key={mins}
              onClick={() => handleSetTime(mins)}
              className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                duration === mins * 60 ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-black/10'
              }`}
            >
              {mins}m
            </button>
          ))}
        </div>
      </div>

      {/* Prayer Requests Section */}
      <div className="flex-1">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          Prayer Requests
        </h2>
        
        <form onSubmit={handleAddRequest} className="flex gap-2 mb-6">
          <input
            type="text"
            value={newRequest}
            onChange={e => setNewRequest(e.target.value)}
            placeholder="Add a prayer request..."
            enterKeyHint="send"
            className="flex-1 p-3 rounded-xl bg-black/5 border border-gray-500/20 focus:border-blue-500 outline-none"
          />
          <button 
            type="submit"
            onPointerDown={(e) => {
              // Prevent focus loss/layout shift on mobile before click registers
              if (newRequest.trim()) {
                e.preventDefault();
                handleAddRequest();
              }
            }}
            disabled={!newRequest.trim()}
            className="p-3 bg-blue-600 text-white rounded-xl disabled:opacity-50"
          >
            <Plus size={24} />
          </button>
        </form>

        <div className="space-y-3">
          {prayerRequests.map(req => (
            <div 
              key={req.id} 
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                req.answered ? 'bg-green-500/10 border-green-500/20' : 'bg-black/5 border-gray-500/20'
              }`}
            >
              <div className="flex items-center gap-3 flex-1">
                <button 
                  onClick={() => togglePrayerRequest(req.id)}
                  className={req.answered ? 'text-green-500' : 'text-gray-400 hover:text-gray-200'}
                >
                  {req.answered ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </button>
                <span className={`text-lg transition-all ${req.answered ? 'line-through opacity-50' : ''}`}>
                  {req.text}
                </span>
              </div>
              <button 
                onClick={() => deletePrayerRequest(req.id)}
                className="p-2 text-red-500 opacity-50 hover:opacity-100 transition-opacity rounded-lg hover:bg-red-500/10"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
          {prayerRequests.length === 0 && (
            <div className="text-center py-8 opacity-50">
              <p>No prayer requests yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
