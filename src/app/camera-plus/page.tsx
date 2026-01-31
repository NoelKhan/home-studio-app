'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraPlusPage() {
  const features = [
    { feature: 'Manual exposure', use: 'Full control' },
    { feature: 'Burst mode', use: 'Action shots' },
    { feature: 'Timer modes', use: 'Self portraits' },
    { feature: 'Stabilization', use: 'Video steady' }
  ];

  const modes = [
    { mode: 'Macro', use: 'Close-up shots' },
    { mode: 'Action', use: 'Sports, motion' },
    { mode: 'Portrait', use: 'Depth effect' },
    { mode: 'Night', use: 'Low light' }
  ];

  const tips = [
    'Simple but effective',
    'Grid overlays help',
    'Horizon level built-in',
    'Quick access controls',
    'Geotagging options',
    'Touch anywhere to shoot',
    'Good for beginners',
    'Apple Watch remote'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">➕ Camera+ App</h1>
        <p className="text-gray-400 mb-8">Enhanced iPhone camera</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📱 Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">🎯 Modes</h2>
            {modes.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{m.mode}</span>
                <span className="text-gray-400">{m.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Camera+ Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}