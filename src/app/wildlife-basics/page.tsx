'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeBasicsPage() {
  const fundamentals = [
    { concept: 'Patience', why: 'Wildlife won\'t pose' },
    { concept: 'Stealth', why: 'Don\'t disturb subjects' },
    { concept: 'Knowledge', why: 'Predict behavior' },
    { concept: 'Timing', why: 'Active hours matter' },
    { concept: 'Ethics', why: 'Animal welfare first' }
  ];

  const gear = [
    { item: 'Telephoto zoom', spec: '100-400, 150-600mm' },
    { item: 'Fast aperture', spec: 'f/4-5.6 minimum' },
    { item: 'Tripod/monopod', spec: 'Stable support' },
    { item: 'Camouflage', spec: 'Blend in' },
    { item: 'Fieldcraft', spec: 'Knowledge > gear' }
  ];

  const tips = [
    'Eye contact essential',
    'Shoot at eye level',
    'Learn animal behavior',
    'Early morning best',
    'Research locations',
    'Camouflage helps',
    'Patience always',
    'Ethics first'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🦁 Wildlife Basics</h1>
        <p className="text-gray-400 mb-8">Foundation skills</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📚 Fundamentals</h2>
            {fundamentals.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.concept}</span>
                <span className="text-gray-500">{f.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📷 Essential Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{g.item}</span>
                <span className="text-gray-500">{g.spec}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Wildlife Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}