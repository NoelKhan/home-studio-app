'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BaseballPhotoPage() {
  const moments = [
    { moment: 'Pitch delivery', timing: 'Anticipate windup' },
    { moment: 'Bat contact', timing: 'Follow ball, burst' },
    { moment: 'Diving catches', timing: 'Watch outfield' },
    { moment: 'Sliding plays', timing: 'Pre-focus base' },
    { moment: 'Home runs', timing: 'Reactions, trot' }
  ];

  const positions = [
    { location: 'Photo well (1st/3rd)', gets: 'Batting, infield' },
    { location: 'Centerfield', gets: 'Pitcher, batter face' },
    { location: 'Dugout area', gets: 'Player reactions' },
    { location: 'Stands', gets: 'Wide stadium shots' }
  ];

  const tips = [
    'Long lens essential',
    '400mm+ for outfield',
    'Anticipate pitch count',
    'Pre-focus on bases',
    'Dugout storytelling',
    'Catch pitcher faces',
    'Day games = best light',
    'Night = high ISO'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚾ Baseball Photography</h1>
        <p className="text-gray-400 mb-8">America&apos;s pastime</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚾ Key Moments</h2>
            {moments.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{m.moment}</span>
                <span className="text-gray-500">{m.timing}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📍 Positions</h2>
            {positions.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.location}</span>
                <span className="text-gray-500">{p.gets}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Baseball Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}