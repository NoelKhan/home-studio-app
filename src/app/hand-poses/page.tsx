'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HandPosesPage() {
  const poses = [
    { pose: 'Relaxed at Side', desc: 'Natural curve, fingers loose' },
    { pose: 'Touching Face', desc: 'Soft contact, not pressing' },
    { pose: 'In Hair', desc: 'Running through, adjusting' },
    { pose: 'On Hip', desc: 'Creates angles, confident' },
    { pose: 'Holding Object', desc: 'Gives purpose, natural' },
    { pose: 'Crossed Arms', desc: 'Avoid tension, keep soft' }
  ];

  const avoid = [
    { issue: 'Clenched Fists', fix: 'Relax, shake out' },
    { issue: 'Flat Palms', fix: 'Soft curve, fingers spread' },
    { issue: 'Hidden Hands', fix: 'Show at least part' },
    { issue: 'Awkward Angles', fix: 'Keep wrist in line' }
  ];

  const tips = [
    'Hands should always be doing something',
    'Soft curves look more elegant',
    'Avoid straight-on palm view',
    'Show side of hand when possible',
    'Light touch on face, don\'t press',
    'Fingers should be relaxed, not rigid',
    'Give them something to hold',
    'Movement helps natural hand position'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤚 Hand Poses</h1>
        <p className="text-gray-400 mb-8">Natural hand positioning guide</p>

        <h2 className="text-2xl font-bold mb-4">✋ Hand Positions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {poses.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{p.pose}</h3>
              <p className="text-sm text-gray-400">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-red-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Common Issues</h2>
            {avoid.map((a, i) => (
              <div key={i} className="mb-2">
                <span className="text-red-400 font-semibold">{a.issue}</span>
                <p className="text-xs text-green-400">Fix: {a.fix}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Hand Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}