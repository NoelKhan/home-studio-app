'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhoneNightPage() {
  const modes = [
    { mode: 'Night mode', how: 'Long exposure stack' },
    { mode: 'Pro mode', how: 'Manual long exposure' },
    { mode: 'Tripod required', how: '2-10 second exposures' },
    { mode: 'ISO control', how: 'Keep low for quality' },
    { mode: 'RAW capture', how: 'More editing flexibility' }
  ];

  const subjects = [
    { subject: 'City skylines', tip: 'Tripod, low ISO' },
    { subject: 'Light trails', tip: 'Pro mode, long exposure' },
    { subject: 'Neon signs', tip: 'Underexpose slightly' },
    { subject: 'Stars', tip: 'Tripod, night mode' },
    { subject: 'Moon', tip: 'Pro mode, fast shutter' }
  ];

  const tips = [
    'Use night mode',
    'Tripod essential',
    'Stable surface',
    'Timer to avoid shake',
    'Low ISO when possible',
    'Tap to focus',
    'RAW for editing',
    'Patience needed'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌙 Phone Night</h1>
        <p className="text-gray-400 mb-8">Low light mobile photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🔧 Modes & Settings</h2>
            {modes.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{m.mode}</span>
                <span className="text-gray-500">{m.how}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.subject}</span>
                <span className="text-gray-500">{s.tip}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Night Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}