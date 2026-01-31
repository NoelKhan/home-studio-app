'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TeamSportsPage() {
  const sports = [
    { sport: 'Football/Soccer', lens: '70-200, 100-400mm' },
    { sport: 'Basketball', lens: '70-200, 24-70mm' },
    { sport: 'Baseball', lens: '100-400, 150-600mm' },
    { sport: 'Hockey', lens: '70-200mm, fast glass' },
    { sport: 'Volleyball', lens: '70-200mm, 24-70mm' }
  ];

  const moments = [
    { moment: 'Goal/Score', emotion: 'Peak excitement' },
    { moment: 'Team huddle', emotion: 'Unity, strategy' },
    { moment: 'Celebration', emotion: 'Joy, relief' },
    { moment: 'Disappointment', emotion: 'Raw emotion' },
    { moment: 'Fan reaction', emotion: 'Story context' }
  ];

  const tips = [
    'Know the rules',
    'Anticipate plays',
    'Both teams matter',
    'Capture reactions',
    'Sideline variety',
    'Pre-game/warm-up',
    'Fan atmosphere',
    'Tell the story'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚽ Team Sports</h1>
        <p className="text-gray-400 mb-8">Group dynamics</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🏆 Sports & Lenses</h2>
            {sports.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.sport}</span>
                <span className="text-gray-500">{s.lens}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🎯 Key Moments</h2>
            {moments.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{m.moment}</span>
                <span className="text-gray-500">{m.emotion}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Team Sports Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}