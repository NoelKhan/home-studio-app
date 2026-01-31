'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ZineMakingPage() {
  const formats = [
    { format: 'Saddle stitch', pages: '8-48 pages' },
    { format: 'Perfect bound', pages: '40+ pages' },
    { format: 'Accordion fold', pages: 'Continuous' },
    { format: 'Risograph', pages: 'Any length' }
  ];

  const tools = [
    { tool: 'InDesign', purpose: 'Professional layout' },
    { tool: 'Canva', purpose: 'Easy templates' },
    { tool: 'Affinity Publisher', purpose: 'Budget pro' },
    { tool: 'Hand assembly', purpose: 'DIY aesthetic' }
  ];

  const tips = [
    'Keep costs low',
    'Small print runs OK',
    'Risograph for aesthetic',
    'DIY feel is charm',
    'Trade with other artists',
    'Sell at zine fairs',
    'Build community',
    'Experiment freely'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📰 Zine Making</h1>
        <p className="text-gray-400 mb-8">DIY publishing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📐 Formats</h2>
            {formats.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.format}</span>
                <span className="text-gray-400">{f.pages}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.tool}</span>
                <span className="text-gray-400">{t.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Zine Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}