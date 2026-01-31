'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HDRPhotographyPage() {
  const bracketSettings = [
    { stops: '±1 EV', shots: '3', use: 'Low contrast scenes' },
    { stops: '±2 EV', shots: '3-5', use: 'Standard HDR' },
    { stops: '±3 EV', shots: '5-7', use: 'High contrast' },
    { stops: '±4 EV', shots: '7-9', use: 'Extreme contrast' }
  ];

  const software = [
    { name: 'Lightroom', method: 'Photo Merge HDR' },
    { name: 'Photoshop', method: 'Merge to HDR Pro' },
    { name: 'Aurora HDR', method: 'Dedicated HDR' },
    { name: 'Photomatix', method: 'Dedicated HDR' }
  ];

  const tips = [
    'Always use tripod for alignment',
    'Shoot in RAW for best results',
    'Use aperture priority or manual',
    'Only vary shutter speed, not aperture',
    'Avoid moving subjects',
    'Bracket more than you think needed',
    'Watch for ghosting artifacts',
    'Keep processing natural-looking'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 HDR Photography</h1>
        <p className="text-gray-400 mb-8">Capture the full dynamic range</p>

        <h2 className="text-2xl font-bold mb-4">📊 Bracket Settings</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {bracketSettings.map((b, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{b.stops}</h3>
              <p className="text-sm text-cyan-400">{b.shots} shots</p>
              <p className="text-xs text-gray-400">Use: {b.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🛠️ HDR Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.name}</span>
                <span className="text-gray-400">{s.method}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 HDR Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}