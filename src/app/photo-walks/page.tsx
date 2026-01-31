'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoWalksPage() {
  const types = [
    { type: 'Urban exploration', location: 'City streets' },
    { type: 'Nature walk', location: 'Parks, trails' },
    { type: 'Golden hour', location: 'Sunset spots' },
    { type: 'Night photography', location: 'City lights' }
  ];

  const gear = [
    { item: 'Camera + one lens', note: 'Keep it light' },
    { item: 'Extra battery', note: 'Essential' },
    { item: 'Comfortable shoes', note: 'Walking a lot!' },
    { item: 'Small bag', note: 'Easy access' }
  ];

  const tips = [
    'Walk with purpose',
    'Stay with the group',
    'Be aware of surroundings',
    'Respect private property',
    'Share your shots after',
    'Try different perspectives',
    'Talk to other walkers',
    'Host your own walks'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚶 Photo Walks</h1>
        <p className="text-gray-400 mb-8">Shoot while exploring</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🌍 Walk Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.type}</span>
                <span className="text-gray-400">{t.location}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🎒 What to Bring</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{g.item}</span>
                <span className="text-gray-400">{g.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Walk Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}