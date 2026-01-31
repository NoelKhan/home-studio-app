'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PromPhotoPage() {
  const mustShots = [
    { shot: 'Full length dress', angle: 'Portrait orientation' },
    { shot: 'Couple pose', angle: 'Slightly angled' },
    { shot: 'Friend groups', angle: 'Wide, organized' },
    { shot: 'Details (corsage)', angle: 'Close-up' }
  ];

  const locations = [
    { location: 'Staircase', why: 'Elegant backdrop' },
    { location: 'Garden', why: 'Natural light' },
    { location: 'Venue entrance', why: 'Event context' },
    { location: 'Classic car', why: 'Memorable prop' }
  ];

  const tips = [
    'Golden hour timing',
    'Show full outfits',
    'Group coordination',
    'Fast turnaround',
    'Social media exports',
    'Candid and posed mix',
    'Parent group shots',
    'Fun props available'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎀 Prom Photos</h1>
        <p className="text-gray-400 mb-8">Capture the night</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📸 Must-Have Shots</h2>
            {mustShots.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{m.shot}</span>
                <span className="text-gray-400">{m.angle}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📍 Locations</h2>
            {locations.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{l.location}</span>
                <span className="text-gray-400">{l.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Prom Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}