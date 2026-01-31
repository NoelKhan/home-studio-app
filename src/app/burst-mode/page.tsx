'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BurstModePage() {
  const speeds = [
    { camera: 'Entry DSLR', fps: '3-5 fps' },
    { camera: 'Mid-range', fps: '6-8 fps' },
    { camera: 'Pro DSLR', fps: '10-14 fps' },
    { camera: 'Mirrorless', fps: '10-20 fps' },
    { camera: 'Pro mirrorless', fps: '20-30+ fps' }
  ];

  const buffers = [
    { format: 'RAW', shots: '15-40 shots' },
    { format: 'JPEG Fine', shots: '50-unlimited' },
    { format: 'RAW+JPEG', shots: '10-25 shots' },
    { format: 'cRAW', shots: '25-60 shots' },
    { format: 'HEIF', shots: '50-100+ shots' }
  ];

  const tips = [
    'Fast cards matter',
    'RAW limits buffer',
    'Time your bursts',
    'Don\'t spray and pray',
    'Short controlled bursts',
    'Pre-buffer feature',
    'Electronic shutter = more fps',
    'Cull ruthlessly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Burst Mode</h1>
        <p className="text-gray-400 mb-8">High-speed shooting</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">⚡ Burst Speeds</h2>
            {speeds.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.camera}</span>
                <span className="text-gray-500">{s.fps}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💾 Buffer Depth</h2>
            {buffers.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{b.format}</span>
                <span className="text-gray-500">{b.shots}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Burst Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}