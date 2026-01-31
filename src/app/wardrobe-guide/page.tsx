'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WardrobeGuidePage() {
  const tips = [
    { tip: 'Solid colors', reason: 'Less distraction' },
    { tip: 'Complementary tones', reason: 'Visual harmony' },
    { tip: 'Avoid logos', reason: 'Timeless look' },
    { tip: 'Layers work well', reason: 'Variety, texture' }
  ];

  const bySession = [
    { type: 'Family', suggest: 'Coordinated, not matching' },
    { type: 'Headshot', suggest: 'Solid, professional' },
    { type: 'Maternity', suggest: 'Flowing, solid colors' },
    { type: 'Engagement', suggest: '2-3 outfit changes' }
  ];

  const advice = [
    'Send guide early',
    'Suggest outfit options',
    'Include color palette',
    'Mention what to avoid',
    'Consider location',
    'Layering adds interest',
    'Fit matters most',
    'Comfortable = confident'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👗 Wardrobe Guide</h1>
        <p className="text-gray-400 mb-8">What to wear advice</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">👔 General Tips</h2>
            {tips.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.tip}</span>
                <span className="text-gray-400">{t.reason}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📸 By Session Type</h2>
            {bySession.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{s.type}</span>
                <span className="text-gray-400">{s.suggest}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Wardrobe Advice</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {advice.map((a, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{a}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}