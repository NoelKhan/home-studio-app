'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PicTimeGuidePage() {
  const features = [
    { feature: 'AI Selection', benefit: 'Auto culling' },
    { feature: 'Galleries', benefit: 'Client delivery' },
    { feature: 'Store', benefit: 'Print sales' },
    { feature: 'Albums', benefit: 'Album proofing' },
    { feature: 'CRM', benefit: 'Client management' }
  ];

  const standout = [
    { feature: 'AI Photo Selection', why: 'Saves hours culling' },
    { feature: 'Built-in CRM', why: 'All-in-one' },
    { feature: 'Album Builder', why: 'Client design' },
    { feature: 'Print Lab', why: 'Integrated fulfillment' }
  ];

  const tips = [
    'Use AI culling feature',
    'Set store markups',
    'Create templates',
    'Enable auto-reminders',
    'Use album proofing',
    'Customize storefront',
    'Track CRM pipeline',
    'Automate workflows'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⏰ Pic-Time Guide</h1>
        <p className="text-gray-400 mb-8">All-in-one gallery platform</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⭐ Standout</h2>
            {standout.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-amber-400">{s.feature}</span>
                <p className="text-xs text-gray-400">{s.why}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pic-Time Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}