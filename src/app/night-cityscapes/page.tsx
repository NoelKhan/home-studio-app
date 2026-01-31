'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NightCityscapesPage() {
  const settings = [
    { setting: 'ISO', value: '100-400' },
    { setting: 'Aperture', value: 'f/8-f/11' },
    { setting: 'Shutter', value: '10-30 seconds' },
    { setting: 'Focus', value: 'Manual, test shots' }
  ];

  const gear = [
    { item: 'Sturdy tripod', essential: 'Must have' },
    { item: 'Remote release', essential: 'Recommended' },
    { item: 'Wide angle lens', essential: 'Very useful' },
    { item: 'ND filter', essential: 'For light trails' }
  ];

  const tips = [
    'Shoot during blue hour',
    'Use mirror lock-up',
    'Bracket exposures',
    'Check for starbursts',
    'Include reflections',
    'Try light trails',
    'Scout locations in day',
    'Watch for sensor noise'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌃 Night Cityscapes</h1>
        <p className="text-gray-400 mb-8">Urban night magic</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🎒 Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{g.item}</span>
                <span className="text-gray-400">{g.essential}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Night City Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}