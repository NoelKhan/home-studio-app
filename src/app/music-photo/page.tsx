'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MusicPhotoPage() {
  const types = [
    { type: 'Concert/live', setting: 'Performance venues' },
    { type: 'Promo shots', setting: 'Studio, location' },
    { type: 'Album covers', setting: 'Conceptual, branded' },
    { type: 'Press photos', setting: 'Editorial, clean' },
    { type: 'Behind the scenes', setting: 'Studio, tour' }
  ];

  const gear = [
    { item: 'Fast primes', why: '35mm f/1.4, 85mm f/1.8' },
    { item: '70-200 f/2.8', why: 'Reach from pit' },
    { item: 'High ISO body', why: 'Low light essential' },
    { item: 'Dual card slots', why: 'Backup important' },
    { item: 'Earplugs', why: 'Protect hearing!' }
  ];

  const tips = [
    'Know the music',
    'Anticipate peaks',
    'Capture emotion',
    'Fast shutter freezes',
    'Work the angles',
    'Respect photo pit rules',
    'Build artist relationships',
    'Deliver quickly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎸 Music Photography</h1>
        <p className="text-gray-400 mb-8">Artists and performances</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Photo Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.type}</span>
                <span className="text-gray-500">{t.setting}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📷 Essential Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{g.item}</span>
                <span className="text-gray-500">{g.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Music Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}