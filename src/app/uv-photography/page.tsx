'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UVPhotographyPage() {
  const applications = [
    { app: 'Forensics', reveals: 'Body fluids, fingerprints' },
    { app: 'Art authentication', reveals: 'Repairs, overpaint' },
    { app: 'Mineral fluorescence', reveals: 'Hidden minerals' },
    { app: 'Medical/dental', reveals: 'Skin conditions, decay' },
    { app: 'Nature/insects', reveals: 'UV patterns on flowers' }
  ];

  const gear = [
    { item: 'UV pass filter', purpose: 'Block visible light' },
    { item: 'UV light source', purpose: 'Wood lamp or LED' },
    { item: 'UV-sensitive camera', purpose: 'Modified or specialty' },
    { item: 'Safety glasses', purpose: 'Eye protection' },
    { item: 'Tripod', purpose: 'Long exposures' }
  ];

  const tips = [
    'Safety first - UV protection',
    'Complete darkness needed',
    'Long exposures typical',
    'White balance challenges',
    'Proper filtration',
    'Test different sources',
    'Document wavelengths used',
    'Combine with visible'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔦 UV Photography</h1>
        <p className="text-gray-400 mb-8">Ultraviolet revelation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Applications</h2>
            {applications.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{a.app}</span>
                <span className="text-gray-500">{a.reveals}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔧 Gear Needed</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{g.item}</span>
                <span className="text-gray-500">{g.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 UV Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}