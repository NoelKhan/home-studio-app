'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoAppsPage() {
  const editing = [
    { app: 'TouchRetouch', specialty: 'Object removal' },
    { app: 'Pixelmator Pro', specialty: 'Full editing' },
    { app: 'Polarr', specialty: 'Color grading' },
    { app: 'Photoleap', specialty: 'Creative effects' }
  ];

  const specialty = [
    { app: 'Slow Shutter Cam', specialty: 'Long exposure' },
    { app: 'ProCamera', specialty: 'Pro controls' },
    { app: 'Spectre', specialty: 'Long exposure AI' },
    { app: 'NeuralCam', specialty: 'Night mode' }
  ];

  const tips = [
    'Try before subscribing',
    'Check export quality',
    'Review permissions',
    'Cloud storage costs',
    'iPad for editing',
    'Combine multiple apps',
    'Backup original files',
    'Watch for sales'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Photo Apps Guide</h1>
        <p className="text-gray-400 mb-8">Best apps for photographers</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎨 Editing Apps</h2>
            {editing.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{e.app}</span>
                <span className="text-gray-400">{e.specialty}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📷 Specialty Apps</h2>
            {specialty.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.app}</span>
                <span className="text-gray-400">{s.specialty}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 App Selection Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}