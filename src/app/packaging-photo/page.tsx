'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PackagingPhotoPage() {
  const shotTypes = [
    { type: 'Box Closed', purpose: 'Retail presentation' },
    { type: 'Box Open', purpose: 'Unboxing experience' },
    { type: 'Contents Layout', purpose: 'What\'s included' },
    { type: 'Detail Shots', purpose: 'Print quality, finishes' },
    { type: 'Lifestyle', purpose: 'Context and scale' }
  ];

  const finishHighlights = [
    { finish: 'Matte', lighting: 'Even, soft light' },
    { finish: 'Gloss', lighting: 'Careful angle, avoid glare' },
    { finish: 'Foil/Metallic', lighting: 'Angled to catch shine' },
    { finish: 'Emboss', lighting: 'Side light for shadows' }
  ];

  const tips = [
    'Show all sides of packaging',
    'Capture special finishes (foil, emboss)',
    'Include scale reference',
    'Demonstrate opening mechanism',
    'Show product nestled inside',
    'Capture sustainability features',
    'Match brand photography style',
    'Include all inserts and materials'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Packaging Photography</h1>
        <p className="text-gray-400 mb-8">Showcase product packaging design</p>

        <h2 className="text-2xl font-bold mb-4">📷 Shot Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {shotTypes.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{s.type}</h3>
              <p className="text-sm text-gray-400">{s.purpose}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✨ Finish Highlights</h2>
            {finishHighlights.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.finish}</span>
                <span className="text-gray-400">{f.lighting}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Packaging Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}