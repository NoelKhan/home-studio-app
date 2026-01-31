'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function IPhonePhotographyPage() {
  const features = [
    { feature: 'Photographic Styles', use: 'Personalized look presets' },
    { feature: 'Cinematic Mode', use: 'Video depth effect' },
    { feature: 'ProRAW', use: 'RAW + computational' },
    { feature: 'Night Mode', use: 'Low light excellence' },
    { feature: 'Deep Fusion', use: 'Texture, detail enhancement' },
    { feature: 'Smart HDR', use: 'Dynamic range expansion' }
  ];

  const lenses = [
    { lens: 'Ultra Wide (0.5x)', best: 'Architecture, landscapes' },
    { lens: 'Wide (1x)', best: 'General use, best quality' },
    { lens: 'Telephoto (2-3x)', best: 'Portraits, compression' },
    { lens: '5x Telephoto', best: 'Pro Max only, reach' }
  ];

  const tips = [
    'Use 1x for best quality',
    'ProRAW for serious edits',
    'Portrait mode works well',
    'Night mode is excellent',
    'Live Photos = mini video',
    'AE/AF lock by holding',
    'Shortcuts for quick camera',
    'iCloud Photos syncing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍎 iPhone Photography</h1>
        <p className="text-gray-400 mb-8">iOS camera mastery</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">✨ Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{f.feature}</span>
                <span className="text-gray-500">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Lens Guide</h2>
            {lenses.map((l, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-blue-400">{l.lens}</div>
                <div className="text-gray-500">Best for: {l.best}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 iPhone Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}