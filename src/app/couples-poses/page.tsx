'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CouplesPosesPage() {
  const romantic = [
    { pose: 'Forehead touch', vibe: 'Intimate' },
    { pose: 'Walking hand in hand', vibe: 'Candid' },
    { pose: 'Piggyback', vibe: 'Playful' },
    { pose: 'Slow dance', vibe: 'Romantic' }
  ];

  const connection = [
    { pose: 'Looking at each other', creates: 'Intimacy' },
    { pose: 'Whispering', creates: 'Authenticity' },
    { pose: 'Nose to nose', creates: 'Closeness' },
    { pose: 'Big hug', creates: 'Warmth' }
  ];

  const tips = [
    'Give them actions',
    'Walk toward camera',
    'Real laughs > posed',
    'Vary the distance',
    'Include movement',
    'Let them be themselves',
    'Capture in-betweens',
    'Direct one at a time'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💕 Couples Poses</h1>
        <p className="text-gray-400 mb-8">Natural posing guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">💗 Romantic Poses</h2>
            {romantic.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.pose}</span>
                <span className="text-gray-400">{p.vibe}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">✨ Connection Poses</h2>
            {connection.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{c.pose}</span>
                <span className="text-gray-400">{c.creates}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Posing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}