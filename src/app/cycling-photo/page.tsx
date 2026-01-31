'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CyclingPhotoPage() {
  const shots = [
    { shot: 'Peloton from above', captures: 'Mass, scale' },
    { shot: 'Sprint finish', captures: 'Intensity, speed' },
    { shot: 'Mountain climb', captures: 'Suffering, determination' },
    { shot: 'Corner lean', captures: 'Technical skill' },
    { shot: 'Victory salute', captures: 'Emotion, celebration' }
  ];

  const settings = [
    { setting: 'Shutter', value: '1/1000s+', effect: 'Freeze action' },
    { setting: 'Pan technique', value: '1/125-250s', effect: 'Motion blur background' },
    { setting: 'Aperture', value: 'f/2.8-4', effect: 'Isolation' },
    { setting: 'Position', value: 'Low angle', effect: 'Dramatic' }
  ];

  const tips = [
    'Know the course',
    'Scout key corners',
    'Panning technique',
    'Multiple positions',
    'Capture suffering faces',
    'Team dynamics',
    'Weather adds drama',
    'Safety first always'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚴 Cycling Photography</h1>
        <p className="text-gray-400 mb-8">Speed and endurance</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📷 Key Shots</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.shot}</span>
                <span className="text-gray-500">{s.captures}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-amber-400">{s.setting}: {s.value}</div>
                <div className="text-gray-500">{s.effect}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Cycling Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}