'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HighSpeedPhotoPage() {
  const subjects = [
    { subject: 'Water drops/splashes', trigger: 'Sound/optical sensor' },
    { subject: 'Bullet impacts', trigger: 'Microphone trigger' },
    { subject: 'Breaking objects', trigger: 'Contact sensor' },
    { subject: 'Insects in flight', trigger: 'Laser beam' },
    { subject: 'Sports action', trigger: 'High frame rate' }
  ];

  const methods = [
    { method: 'Flash freeze', setup: 'Dark room + short flash' },
    { method: 'High FPS camera', setup: '1000+ fps capture' },
    { method: 'Sound trigger', setup: 'Mic + delay circuit' },
    { method: 'Laser/IR break', setup: 'Beam + trigger' }
  ];

  const tips = [
    'Dark room essential',
    'Flash duration matters',
    'Timing is everything',
    'Multiple attempts needed',
    'Clean up between shots',
    'Test trigger delays',
    'Use manual focus',
    'Pre-focus on zone'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ High Speed Photography</h1>
        <p className="text-gray-400 mb-8">Freezing the impossible</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.subject}</span>
                <span className="text-gray-500">{s.trigger}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⚙️ Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-blue-400">{m.method}</div>
                <div className="text-gray-500">{m.setup}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 High Speed Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}