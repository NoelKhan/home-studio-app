'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PolaroidPage() {
  const cameras = [
    { camera: 'Polaroid Now', type: 'Modern, auto' },
    { camera: 'Polaroid SX-70', type: 'Classic, manual focus' },
    { camera: 'Polaroid 600', type: 'Classic, auto' },
    { camera: 'Polaroid Go', type: 'Tiny, portable' },
    { camera: 'I-2', type: 'High-end, manual control' }
  ];

  const film = [
    { type: 'i-Type', use: 'Modern cameras, no battery' },
    { type: '600', use: 'Classic 600 cameras' },
    { type: 'SX-70', use: 'SX-70, lower ISO' },
    { type: 'Go', use: 'Polaroid Go only' },
    { type: 'Spectra', use: 'Discontinued wide format' }
  ];

  const tips = [
    'Shield ejecting film',
    'Temperature affects dev',
    'Don\'t shake the print',
    'Store film cold',
    'Face down while developing',
    'Good light = good shots',
    'Flash helps indoors',
    'Embrace imperfection'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Polaroid</h1>
        <p className="text-gray-400 mb-8">Instant photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📷 Cameras</h2>
            {cameras.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{c.camera}</span>
                <span className="text-gray-500">{c.type}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🎞️ Film Types</h2>
            {film.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{f.type}</span>
                <span className="text-gray-500">{f.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Polaroid Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}