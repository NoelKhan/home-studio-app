'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiRetouchingPage() {
  const features = [
    { feature: 'Skin smoothing', effect: 'Natural retouching' },
    { feature: 'Blemish removal', effect: 'Auto spot healing' },
    { feature: 'Eye enhancement', effect: 'Brighten, enlarge' },
    { feature: 'Face sculpting', effect: 'Subtle reshaping' }
  ];

  const tools = [
    { tool: 'PortraitPro', specialty: 'Portrait-focused' },
    { tool: 'Facetune', specialty: 'Mobile portraits' },
    { tool: 'Retouch4me', specialty: 'Batch retouching' },
    { tool: 'Evoto AI', specialty: 'Pro retouching' }
  ];

  const tips = [
    'Preserve natural look',
    'Don\'t over-smooth skin',
    'Keep some texture',
    'Eye enhancement subtle',
    'Match lighting direction',
    'Check at 100% zoom',
    'Keep original backup',
    'Client preference varies'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤 AI Retouching</h1>
        <p className="text-gray-400 mb-8">Portrait enhancement</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{f.feature}</span>
                <span className="text-gray-400">{f.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{t.tool}</span>
                <span className="text-gray-400">{t.specialty}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 AI Retouching Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}