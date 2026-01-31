'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';

type TimerMode = 'countdown' | 'interval' | 'stopwatch';

interface PresetTimer {
  name: string;
  seconds: number;
  description: string;
}

const PRESETS: PresetTimer[] = [
  { name: '2-Second Delay', seconds: 2, description: 'Quick self-portrait delay' },
  { name: '10-Second Delay', seconds: 10, description: 'Standard camera timer' },
  { name: '30-Second Pose', seconds: 30, description: 'Time per pose' },
  { name: '1-Minute Setup', seconds: 60, description: 'Quick lighting adjustment' },
  { name: '5-Minute Session', seconds: 300, description: 'Mini shoot session' },
  { name: '15-Minute Block', seconds: 900, description: 'Full shoot segment' },
];

export default function TimerPage() {
  const [mode, setMode] = useState<TimerMode>('countdown');
  const [timeLeft, setTimeLeft] = useState(10);
  const [initialTime, setInitialTime] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const [intervalTime, setIntervalTime] = useState(30);
  const [intervalCount, setIntervalCount] = useState(0);
  const [stopwatchTime, setStopwatchTime] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio context for beep
    audioRef.current = new Audio('data:audio/wav;base64,UklGRjIAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAAABmYWN0BAAAAAAAAABkYXRhAAAAAA==');
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isRunning) {
      if (mode === 'countdown' || mode === 'interval') {
        timer = setInterval(() => {
          setTimeLeft(prev => {
            if (prev <= 1) {
              // Play beep
              playBeep();
              
              if (mode === 'interval') {
                setIntervalCount(c => c + 1);
                return intervalTime;
              } else {
                setIsRunning(false);
                return 0;
              }
            }
            // Beep at 3, 2, 1
            if (prev <= 4) playBeep();
            return prev - 1;
          });
        }, 1000);
      } else if (mode === 'stopwatch') {
        timer = setInterval(() => {
          setStopwatchTime(prev => prev + 1);
        }, 1000);
      }
    }

    return () => clearInterval(timer);
  }, [isRunning, mode, intervalTime]);

  const playBeep = () => {
    // Simple beep using Web Audio API
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.frequency.value = 800;
      gain.gain.value = 0.3;
      oscillator.start();
      setTimeout(() => oscillator.stop(), 100);
    } catch (e) {
      // Audio not supported
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    if (mode === 'countdown') {
      setTimeLeft(initialTime);
    } else if (mode === 'interval') {
      setTimeLeft(intervalTime);
      setIntervalCount(0);
    } else {
      setStopwatchTime(0);
    }
  };

  const handlePreset = (preset: PresetTimer) => {
    setInitialTime(preset.seconds);
    setTimeLeft(preset.seconds);
    setIsRunning(false);
  };

  const handleCustomTime = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    setInitialTime(value);
    setTimeLeft(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">⏱️ Shoot Timer</h1>
          <p className="text-gray-300">Countdown timer for self-portraits and timed sessions</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Mode Selector */}
        <div className="flex justify-center gap-2 mb-8">
          {(['countdown', 'interval', 'stopwatch'] as TimerMode[]).map(m => (
            <button
              key={m}
              onClick={() => { setMode(m); handleReset(); }}
              className={`px-6 py-3 rounded-lg font-semibold capitalize transition ${
                mode === m 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Timer Display */}
        <div className="bg-slate-700 rounded-2xl p-12 border border-slate-600 mb-8 text-center">
          <div className={`text-8xl md:text-9xl font-mono font-bold mb-8 ${
            isRunning && timeLeft <= 3 && mode !== 'stopwatch' ? 'text-red-400 animate-pulse' : 'text-white'
          }`}>
            {mode === 'stopwatch' ? formatTime(stopwatchTime) : formatTime(timeLeft)}
          </div>

          {mode === 'interval' && (
            <div className="text-2xl text-blue-400 mb-4">
              Interval #{intervalCount + 1}
            </div>
          )}

          {/* Controls */}
          <div className="flex justify-center gap-4">
            {!isRunning ? (
              <button
                onClick={handleStart}
                className="bg-green-600 hover:bg-green-500 text-white px-12 py-4 rounded-xl text-xl font-bold transition"
              >
                ▶ Start
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="bg-yellow-600 hover:bg-yellow-500 text-white px-12 py-4 rounded-xl text-xl font-bold transition"
              >
                ⏸ Pause
              </button>
            )}
            <button
              onClick={handleReset}
              className="bg-slate-600 hover:bg-slate-500 text-white px-12 py-4 rounded-xl text-xl font-bold transition"
            >
              ↺ Reset
            </button>
          </div>
        </div>

        {/* Mode-specific settings */}
        {mode === 'countdown' && (
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600 mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Quick Presets</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {PRESETS.map(preset => (
                <button
                  key={preset.name}
                  onClick={() => handlePreset(preset)}
                  className={`p-4 rounded-lg text-left transition ${
                    initialTime === preset.seconds 
                      ? 'bg-blue-600 border-blue-500' 
                      : 'bg-slate-800 hover:bg-slate-750 border-slate-600'
                  } border`}
                >
                  <p className="text-white font-semibold">{preset.name}</p>
                  <p className="text-gray-400 text-sm">{formatTime(preset.seconds)}</p>
                </button>
              ))}
            </div>

            <div className="mt-6">
              <label className="text-white font-semibold block mb-2">Custom Time (seconds)</label>
              <input
                type="number"
                value={initialTime}
                onChange={handleCustomTime}
                min="1"
                max="3600"
                className="bg-slate-800 border border-slate-600 rounded px-4 py-2 text-white w-32"
              />
            </div>
          </div>
        )}

        {mode === 'interval' && (
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600 mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Interval Settings</h2>
            <p className="text-gray-300 mb-4">Perfect for timed pose changes or product rotations</p>
            <div>
              <label className="text-white font-semibold block mb-2">Seconds per interval</label>
              <input
                type="number"
                value={intervalTime}
                onChange={(e) => {
                  const val = parseInt(e.target.value) || 30;
                  setIntervalTime(val);
                  setTimeLeft(val);
                }}
                min="5"
                max="300"
                className="bg-slate-800 border border-slate-600 rounded px-4 py-2 text-white w-32"
              />
            </div>
          </div>
        )}

        {/* Use Cases */}
        <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
          <h2 className="text-xl font-bold text-white mb-4">Timer Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">🤳 Self-Portraits</h3>
              <p className="text-gray-400 text-sm">Use 10-second countdown to get into position after pressing shutter</p>
            </div>
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">🎭 Pose Changes</h3>
              <p className="text-gray-400 text-sm">Use interval mode (30 sec) to time pose transitions</p>
            </div>
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">📦 Product Rotation</h3>
              <p className="text-gray-400 text-sm">Use interval mode for consistent product rotation shots</p>
            </div>
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">⏰ Session Tracking</h3>
              <p className="text-gray-400 text-sm">Use stopwatch to track total shooting time</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
