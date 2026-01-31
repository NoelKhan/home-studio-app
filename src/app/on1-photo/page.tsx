'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function On1PhotoPage() {
  const features = [
    { feature: 'Sky Swap AI', quality: 'One-click' },
    { feature: 'Portrait AI', quality: 'Skin/eyes' },
    { feature: 'NoNoise AI', quality: 'Best-in-class' },
    { feature: 'Effects', quality: 'Hundreds' }
  ];

  const pricing = [
    { plan: 'Subscription', price: '$8/mo' },
    { plan: 'Perpetual', price: '$150/yr upgrade' },
    { plan: 'Mobile', price: 'Included' },
    { plan: 'Free trial', price: '14 days' }
  ];

  const tips = [
    'Non-destructive edits',
    'AI tools are solid',
    'Works as plugin too',
    'NoNoise AI impressive',
    'Browse mode = catalog',
    'Layers for composites',
    'Presets marketplace',
    'Standalone or plugin'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">1️⃣ ON1 Photo RAW</h1>
        <p className="text-gray-400 mb-8">All-in-one photo editor</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⭐ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{f.feature}</span>
                <span className="text-gray-400">{f.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💰 Pricing</h2>
            {pricing.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{p.plan}</span>
                <span className="text-gray-400">{p.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 ON1 Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}