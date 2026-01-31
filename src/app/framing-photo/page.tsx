'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FramingPhotoPage() {
  const natural = [
    { frame: 'Doorways/windows', effect: 'Architectural' },
    { frame: 'Tree branches', effect: 'Natural border' },
    { frame: 'Arches', effect: 'Classic elegance' },
    { frame: 'Tunnels', effect: 'Depth focus' }
  ];

  const creative = [
    { frame: 'Hands around face', effect: 'Portrait focus' },
    { frame: 'Mirror reflection', effect: 'Artistic' },
    { frame: 'Foreground blur', effect: 'Depth' },
    { frame: 'Light/shadow', effect: 'Dramatic' }
  ];

  const tips = [
    'Draw attention inward',
    'Frame doesn\'t need sharp',
    'Can be partial frame',
    'Add depth to scene',
    'Look for natural frames',
    'Foreground elements work',
    'Create context',
    'Direct viewer\'s eye'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Framing</h1>
        <p className="text-gray-400 mb-8">Frame within a frame</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🌿 Natural Frames</h2>
            {natural.map((n, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{n.frame}</span>
                <span className="text-gray-400">{n.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎨 Creative Frames</h2>
            {creative.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.frame}</span>
                <span className="text-gray-400">{c.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Framing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}