'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DisposableCamerasPage() {
  const cameras = [
    { camera: 'Kodak FunSaver', iso: '800', flashes: '27 exp', look: 'Classic warm' },
    { camera: 'Fujifilm QuickSnap', iso: '400', flashes: '27 exp', look: 'Cool tones' },
    { camera: 'Ilford HP5', iso: '400 B&W', flashes: '27 exp', look: 'Classic B&W' },
    { camera: 'Kodak Waterproof', iso: '800', flashes: '27 exp', look: 'Underwater capable' }
  ];

  const uses = [
    { use: 'Weddings', why: 'Guest table cameras' },
    { use: 'Parties', why: 'Fun candid moments' },
    { use: 'Travel', why: 'No worry if lost' },
    { use: 'Kids', why: 'Safe to hand off' },
    { use: 'Aesthetic', why: 'Nostalgic look' }
  ];

  const tips = [
    'Use flash indoors always',
    'Get close to subjects',
    'Bright light = best results',
    'Don\'t expect sharpness',
    'Embrace the grain',
    'Great for parties',
    'Give to wedding guests',
    'Develop promptly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Disposable Cameras</h1>
        <p className="text-gray-400 mb-8">Single-use fun</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📷 Popular Options</h2>
            {cameras.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-yellow-400">{c.camera}</div>
                <div className="text-gray-500">ISO {c.iso} • {c.flashes} • {c.look}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎉 Best Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{u.use}</span>
                <span className="text-gray-500">{u.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Disposable Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}