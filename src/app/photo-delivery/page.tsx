'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoDeliveryPage() {
  const methods = [
    { method: 'Online gallery', best: 'Downloads, prints' },
    { method: 'USB drive', best: 'Physical keepsake' },
    { method: 'Cloud storage', best: 'Simple delivery' },
    { method: 'Print box', best: 'Premium gift' }
  ];

  const platforms = [
    { platform: 'Pixieset', feature: 'Galleries + sales' },
    { platform: 'Pic-Time', feature: 'Slideshow, store' },
    { platform: 'CloudSpot', feature: 'Simple galleries' },
    { platform: 'ShootProof', feature: 'Full platform' }
  ];

  const tips = [
    'Beautiful presentation',
    'Clear download instructions',
    'Multiple size options',
    'Backup originals',
    'Set expiration clearly',
    'Send sneak peeks',
    'Build anticipation',
    'Follow up after'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📤 Photo Delivery</h1>
        <p className="text-gray-400 mb-8">Share the final product</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📦 Delivery Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{m.method}</span>
                <span className="text-gray-400">{m.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔧 Gallery Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{p.platform}</span>
                <span className="text-gray-400">{p.feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Delivery Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}