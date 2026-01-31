'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BandPhotoPage() {
  const locations = [
    { location: 'Rehearsal space', vibe: 'Authentic, raw' },
    { location: 'Urban streets', vibe: 'Edgy, modern' },
    { location: 'Abandoned buildings', vibe: 'Dramatic, gritty' },
    { location: 'Studio backdrop', vibe: 'Clean, versatile' },
    { location: 'Concert venue', vibe: 'Natural habitat' }
  ];

  const poses = [
    { pose: 'Walking towards', feel: 'Confident, dynamic' },
    { pose: 'Leaning/casual', feel: 'Relaxed, cool' },
    { pose: 'Performance setup', feel: 'Action, energy' },
    { pose: 'Individual + group', feel: 'Versatility' },
    { pose: 'Candid interaction', feel: 'Authentic bond' }
  ];

  const tips = [
    'Capture band chemistry',
    'Each member stands out',
    'Match their genre/style',
    'Include instruments',
    'Variety of compositions',
    'Lighting sets mood',
    'Action + static shots',
    'Deliver multiple crops'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎤 Band Photography</h1>
        <p className="text-gray-400 mb-8">Group artist portraits</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📍 Location Ideas</h2>
            {locations.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{l.location}</span>
                <span className="text-gray-500">{l.vibe}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📷 Posing Ideas</h2>
            {poses.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.pose}</span>
                <span className="text-gray-500">{p.feel}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Band Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}