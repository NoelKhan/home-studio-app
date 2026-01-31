'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MemoryCardsPage() {
  const cardTypes = [
    { type: 'SD/SDHC/SDXC', speed: 'Class 10 / UHS-I/II', use: 'Most cameras' },
    { type: 'CFexpress', speed: 'Very fast', use: 'Pro cameras, video' },
    { type: 'XQD', speed: 'Fast', use: 'Nikon pro bodies' },
    { type: 'MicroSD', speed: 'Varies', use: 'Drones, action cams' }
  ];

  const speedRatings = [
    { rating: 'Class 10', speed: '10 MB/s min', use: 'HD video' },
    { rating: 'UHS-I', speed: '104 MB/s max', use: 'Standard use' },
    { rating: 'UHS-II', speed: '312 MB/s max', use: 'Burst shooting' },
    { rating: 'V30/V60/V90', speed: '30/60/90 MB/s min', use: '4K-8K video' }
  ];

  const tips = [
    'Buy from reputable sellers only',
    'Format in camera, not computer',
    'Use multiple smaller cards vs one large',
    'Replace cards every 2-3 years',
    'Keep spares in protective case',
    'Never remove while writing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💾 Memory Cards Guide</h1>
        <p className="text-gray-400 mb-8">Choose the right storage for your camera</p>

        <h2 className="text-2xl font-bold mb-4">🗂️ Card Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {cardTypes.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.type}</h3>
              <p className="text-sm text-cyan-400">Speed: {c.speed}</p>
              <p className="text-xs text-gray-400">Use: {c.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚡ Speed Ratings</h2>
            {speedRatings.map((s, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between"><span className="text-cyan-400">{s.rating}</span><span className="text-yellow-400">{s.speed}</span></div>
                <p className="text-xs text-gray-400">{s.use}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Memory Card Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}