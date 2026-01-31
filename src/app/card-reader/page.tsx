'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CardReaderPage() {
  const types = [
    { type: 'USB-A Reader', speed: 'Up to USB 3.0', compat: 'Universal' },
    { type: 'USB-C Reader', speed: 'USB 3.1/3.2', compat: 'Modern laptops' },
    { type: 'Thunderbolt', speed: 'Very fast', compat: 'Mac/PC' },
    { type: 'CFexpress', speed: 'Up to 1700MB/s', compat: 'Pro cameras' }
  ];

  const cardTypes = [
    { card: 'SD/SDHC/SDXC', camera: 'Most cameras' },
    { card: 'microSD', camera: 'Drones, action cams' },
    { card: 'CFexpress Type A', camera: 'Sony' },
    { card: 'CFexpress Type B', camera: 'Canon, Nikon' },
    { card: 'XQD', camera: 'Older Nikon' }
  ];

  const tips = [
    'Match reader speed to card speed',
    'USB 3.0+ for fast transfers',
    'Get multi-format if needed',
    'CFexpress needs specific reader',
    'Built-in readers often slower',
    'Eject cards properly',
    'Keep reader clean',
    'Carry backup reader'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💳 Card Reader</h1>
        <p className="text-gray-400 mb-8">Fast media card importing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📀 Reader Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{t.type}</span>
                <p className="text-xs text-gray-400">{t.speed} | {t.compat}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">💾 Card Types</h2>
            {cardTypes.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.card}</span>
                <span className="text-gray-400">{c.camera}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Card Reader Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}