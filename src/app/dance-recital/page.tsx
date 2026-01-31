'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DanceRecitalPage() {
  const challenges = [
    { challenge: 'Stage lighting', solution: 'High ISO, fast lens' },
    { challenge: 'Movement blur', solution: '1/250s minimum' },
    { challenge: 'No flash', solution: 'f/2.8 or wider' },
    { challenge: 'Distance', solution: '70-200mm essential' }
  ];

  const keyShots = [
    { shot: 'Leap/jump', timing: 'Peak height' },
    { shot: 'Solo spotlight', timing: 'Center stage' },
    { shot: 'Group formation', timing: 'Synchronized' },
    { shot: 'Finale bow', timing: 'Emotional moment' }
  ];

  const tips = [
    'Attend rehearsal',
    'Know the routine',
    'Silent shutter if possible',
    'Shoot from wings',
    'Wide and tight variety',
    'Capture expressions',
    'Pre-focus technique',
    'Memory cards ready'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💃 Dance Recital</h1>
        <p className="text-gray-400 mb-8">Performance photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">⚡ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.challenge}</span>
                <span className="text-gray-400">{c.solution}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📸 Key Shots</h2>
            {keyShots.map((k, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{k.shot}</span>
                <span className="text-gray-400">{k.timing}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Recital Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}