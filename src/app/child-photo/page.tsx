'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ChildPhotoPage() {
  const ages = [
    { age: 'Toddler (1-3)', tips: 'Fast lens, patience, snacks' },
    { age: 'Preschool (3-5)', tips: 'Games, silliness, rewards' },
    { age: 'School age (6-10)', tips: 'Conversation, interests' },
    { age: 'Tweens (11-13)', tips: 'Treat like teens, respect' }
  ];

  const techniques = [
    { tech: 'Get on their level', result: 'Better connection' },
    { tech: 'Continuous shooting', result: 'Catch moments' },
    { tech: 'Fast shutter speed', result: 'Freeze movement' },
    { tech: 'Wide aperture', result: 'Soft backgrounds' },
    { tech: 'Natural light', result: 'Flattering, easy' }
  ];

  const tips = [
    'Patience is essential',
    'Make it fun/playful',
    'Bring props/toys',
    'Capture real emotions',
    'Parents as helpers',
    'Take breaks as needed',
    'Best light = best mood',
    'Embrace imperfection'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👶 Child Photography</h1>
        <p className="text-gray-400 mb-8">Capture childhood magic</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">👦 Age Guide</h2>
            {ages.map((a, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-green-400">{a.age}</div>
                <div className="text-gray-500">{a.tips}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.tech}</span>
                <span className="text-gray-500">{t.result}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Child Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}