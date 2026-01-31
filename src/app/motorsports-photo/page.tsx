'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MotorsportsPhotoPage() {
  const techniques = [
    { technique: 'Panning', setting: '1/125-250s', effect: 'Motion blur BG' },
    { technique: 'Freeze frame', setting: '1/2000s+', effect: 'Sharp detail' },
    { technique: 'Corner exit', setting: 'Continuous AF', effect: 'Acceleration' },
    { technique: 'Wide establishing', setting: 'f/8+', effect: 'Track context' }
  ];

  const spots = [
    { location: 'Apex of corners', gets: 'Lean, action' },
    { location: 'Start/finish line', gets: 'Speed, pack' },
    { location: 'Pit lane', gets: 'Crew, strategy' },
    { location: 'Podium area', gets: 'Celebrations' },
    { location: 'Elevated stands', gets: 'Overview shots' }
  ];

  const tips = [
    'Ear protection essential',
    'Practice panning',
    'Know the track',
    'Pre-focus on spots',
    'Variety of shutter speeds',
    'Capture emotion',
    'Include fans/atmosphere',
    'Safety behind barriers'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏎️ Motorsports Photography</h1>
        <p className="text-gray-400 mb-8">Speed and adrenaline</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-red-400">{t.technique}: {t.setting}</div>
                <div className="text-gray-500">{t.effect}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📍 Best Spots</h2>
            {spots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.location}</span>
                <span className="text-gray-500">{s.gets}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Motorsport Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}