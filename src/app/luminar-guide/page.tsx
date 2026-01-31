'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LuminarGuidePage() {
  const aiTools = [
    { tool: 'Sky AI', effect: 'Replace skies' },
    { tool: 'Face AI', effect: 'Portrait enhance' },
    { tool: 'Structure AI', effect: 'Detail boost' },
    { tool: 'Atmosphere AI', effect: 'Add fog/haze' }
  ];

  const features = [
    { feature: 'Extensions', use: 'Works with LR' },
    { feature: 'Templates', use: 'One-click looks' },
    { feature: 'Layers', use: 'Blend effects' },
    { feature: 'Masking', use: 'Selective edits' }
  ];

  const tips = [
    'Use as LR plugin',
    'AI tools save time',
    'Sky replacement realistic',
    'Don\'t overdo AI',
    'Templates as starting point',
    'Portrait tools powerful',
    'Standalone or plugin',
    'Great for landscapes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌟 Luminar Neo Guide</h1>
        <p className="text-gray-400 mb-8">AI-powered photo editing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🤖 AI Tools</h2>
            {aiTools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.tool}</span>
                <span className="text-gray-400">{t.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Luminar Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}