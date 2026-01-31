'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FiveHundredPxGuidePage() {
  const features = [
    { feature: 'Pulse score', use: 'Image ranking' },
    { feature: 'Licensing', use: 'Sell your work' },
    { feature: 'Quests', use: 'Photo challenges' },
    { feature: 'Directories', use: 'Get discovered' }
  ];

  const goals = [
    { goal: 'Editor\'s Choice', how: 'Quality recognition' },
    { goal: 'Popular page', how: 'High engagement' },
    { goal: 'Licensing sales', how: 'Passive income' },
    { goal: 'Quest wins', how: 'Exposure, prizes' }
  ];

  const tips = [
    'Post your best work',
    'Timing matters',
    'Engage with community',
    'Complete profile',
    'Enable licensing',
    'Enter Quests regularly',
    'Quality over quantity',
    'Mobile app available'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 500px Guide</h1>
        <p className="text-gray-400 mb-8">Photo showcase platform</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🎯 Goals</h2>
            {goals.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{g.goal}</span>
                <span className="text-gray-400">{g.how}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 500px Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}