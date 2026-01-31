'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MoonPhotographyPage() {
  const settings = [
    { type: 'Full moon (detail)', settings: 'f/8, 1/125, ISO 100' },
    { type: 'Crescent moon', settings: 'f/5.6, 1/60, ISO 200' },
    { type: 'Moon + landscape', settings: 'Composite/blend' },
    { type: 'Lunar eclipse', settings: 'Varies by phase' }
  ];

  const gear = [
    { item: '200mm+ telephoto', use: 'Moon detail' },
    { item: 'Tripod', use: 'Essential' },
    { item: '2x teleconverter', use: 'More reach' },
    { item: 'Remote release', use: 'Reduce shake' }
  ];

  const tips = [
    'Looney 11 rule: f/11, 1/ISO',
    'Moon moves fast - quick shots',
    'Best detail at terminator',
    'Shoot around moonrise/set',
    'Use mirror lock-up',
    'Crop in post for size',
    'Include foreground for scale',
    'Plan with PhotoPills'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌙 Moon Photography</h1>
        <p className="text-gray-400 mb-8">Capture lunar beauty</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-300">⚙️ Settings by Type</h2>
            {settings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-slate-300">{s.type}</span>
                <span className="text-gray-500 text-xs block">{s.settings}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-zinc-300">🎒 Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-zinc-300">{g.item}</span>
                <span className="text-gray-400">{g.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-slate-800 to-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Moon Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-slate-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}