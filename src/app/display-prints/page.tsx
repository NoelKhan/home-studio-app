'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DisplayPrintsPage() {
  const locations = [
    { location: 'Above Sofa', size: 'Large statement piece' },
    { location: 'Hallway', size: 'Gallery series' },
    { location: 'Stairway', size: 'Progressive sizes' },
    { location: 'Bedroom', size: 'Personal/intimate' },
    { location: 'Office', size: 'Professional work' }
  ];

  const arrangements = [
    { type: 'Single Statement', desc: 'One large piece' },
    { type: 'Diptych', desc: 'Two matched panels' },
    { type: 'Triptych', desc: 'Three panel set' },
    { type: 'Gallery Wall', desc: 'Multiple frames' },
    { type: 'Asymmetric', desc: 'Organic grouping' }
  ];

  const tips = [
    'Eye level is 57-60 inches',
    'Group prints 2-3" apart',
    'Large room = large art',
    'Match frame style to decor',
    'Consider lighting angles',
    'Use picture lights for drama',
    'Avoid direct sunlight',
    'Balance with furniture'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏠 Display Prints</h1>
        <p className="text-gray-400 mb-8">Hanging and displaying artwork</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📍 Locations</h2>
            {locations.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{l.location}</span>
                <span className="text-gray-400">{l.size}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🖼️ Arrangements</h2>
            {arrangements.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{a.type}</span>
                <span className="text-gray-400">{a.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Display Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}