'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SnowPhotoPage() {
  const challenges = [
    { challenge: 'Exposure', solution: '+1 to +2 stops compensation' },
    { challenge: 'Battery life', solution: 'Keep warm, bring extras' },
    { challenge: 'Condensation', solution: 'Bag camera before inside' },
    { challenge: 'White balance', solution: 'Avoid blue cast, warm up' },
    { challenge: 'Contrast', solution: 'Look for color/shadow' }
  ];

  const subjects = [
    { subject: 'Falling snow', technique: 'Flash or backlight' },
    { subject: 'Snow textures', technique: 'Side light, macro' },
    { subject: 'Landscapes', technique: 'Overexpose, find contrast' },
    { subject: 'Wildlife', technique: 'Tracks, animals in snow' },
    { subject: 'Activities', technique: 'Sports, snowball fights' }
  ];

  const tips = [
    'Overexpose for white snow',
    'Warm spare batteries',
    'Bag camera before warmth',
    'Let camera acclimatize',
    'Protect from moisture',
    'Add color elements',
    'Side light shows texture',
    'Fresh snow is best'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">❄️ Snow Photography</h1>
        <p className="text-gray-400 mb-8">Winter wonderland</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🔧 Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.subject}</span>
                <span className="text-gray-500">{s.technique}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Snow Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}