'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClientProofsPage() {
  const platforms = [
    { platform: 'Pic-Time', feature: 'Sales, galleries' },
    { platform: 'Pixieset', feature: 'Clean design' },
    { platform: 'ShootProof', feature: 'Integrated sales' },
    { platform: 'CloudSpot', feature: 'Modern, simple' }
  ];

  const features = [
    { feature: 'Watermarks', purpose: 'Protect work' },
    { feature: 'Favorites', purpose: 'Client selection' },
    { feature: 'Downloads', purpose: 'Delivery' },
    { feature: 'Print ordering', purpose: 'Revenue' }
  ];

  const tips = [
    'Password protect',
    'Expiration dates',
    'Watermark proofs',
    'Enable favorites',
    'Brand your galleries',
    'Mobile friendly',
    'Print integration',
    'Download limits'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Client Proofs</h1>
        <p className="text-gray-400 mb-8">Deliver work professionally</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🌐 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{p.platform}</span>
                <span className="text-gray-400">{p.feature}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{f.feature}</span>
                <span className="text-gray-400">{f.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Gallery Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}