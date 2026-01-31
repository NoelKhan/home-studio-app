'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function IntervalometerPage() {
  const settings = [
    { setting: 'Interval', desc: 'Time between shots', typical: '1-30 seconds' },
    { setting: 'Number of Shots', desc: 'Total frames to capture', typical: '100-500+' },
    { setting: 'Delay', desc: 'Time before start', typical: '0-60 seconds' },
    { setting: 'Long Exposure', desc: 'Shutter time per shot', typical: '1-30 seconds' }
  ];

  const uses = [
    { use: 'Time-Lapse', interval: '1-5 sec', shots: '300-600' },
    { use: 'Star Trails', interval: '30 sec', shots: '100-200' },
    { use: 'Construction', interval: '5-15 min', shots: 'Daily' },
    { use: 'Plant Growth', interval: '1-4 hours', shots: 'Weeks' },
    { use: 'Clouds', interval: '2-5 sec', shots: '200-400' }
  ];

  const tips = [
    'Calculate total shoot time before starting',
    'Use manual exposure for consistency',
    'Disable auto power off on camera',
    'Check memory card space',
    'Use AC power for long sessions',
    'Test sequence with a few shots first'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⏱️ Intervalometer</h1>
        <p className="text-gray-400 mb-8">Automate your time-lapse and long exposures</p>

        <h2 className="text-2xl font-bold mb-4">⚙️ Key Settings</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {settings.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.setting}</h3>
              <p className="text-sm text-gray-400">{s.desc}</p>
              <p className="text-xs text-cyan-400">Typical: {s.typical}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Common Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between"><span className="text-cyan-400">{u.use}</span><span className="text-yellow-400">{u.interval}</span></div>
                <p className="text-xs text-gray-400">Shots: {u.shots}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Intervalometer Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}