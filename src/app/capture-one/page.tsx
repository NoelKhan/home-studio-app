'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CaptureOnePage() {
  const advantages = [
    { advantage: 'Color science', detail: 'Better skin tones' },
    { advantage: 'Tethering', detail: 'Industry best' },
    { advantage: 'Layer editing', detail: 'Complex adjustments' },
    { advantage: 'Speed', detail: 'Fast with large files' }
  ];

  const features = [
    { feature: 'Sessions', use: 'Per-project workflow' },
    { feature: 'Styles', use: 'Like presets' },
    { feature: 'Layers', use: 'Non-destructive masks' },
    { feature: 'Luma Range', use: 'Luminosity masking' }
  ];

  const tips = [
    'Use sessions for shoots',
    'Catalog for archive',
    'Layer system = powerful',
    'Custom keyboard shortcuts',
    'Great for tethered shooting',
    'Style brushes save time',
    'Better RAW rendering',
    'Steeper learning curve'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Capture One</h1>
        <p className="text-gray-400 mb-8">Professional RAW processor</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🏆 Advantages</h2>
            {advantages.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{a.advantage}</span>
                <span className="text-gray-400">{a.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Capture One Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}