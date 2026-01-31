'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AIBackgroundsPage() {
  const tools = [
    { tool: 'Remove.bg', type: 'Background removal', cost: 'Free/credits' },
    { tool: 'Photoshop', type: 'Remove + Generative Fill', cost: 'CC Sub' },
    { tool: 'Luminar Neo', type: 'Sky replacement', cost: '$79+' },
    { tool: 'Canva', type: 'Background remover', cost: 'Pro/$13/mo' },
    { tool: 'Photoroom', type: 'Product backgrounds', cost: 'Free/Pro' }
  ];

  const uses = [
    { use: 'Product photography', benefit: 'Clean white backgrounds' },
    { use: 'Portrait sessions', benefit: 'Replace distracting BGs' },
    { use: 'Sky replacement', benefit: 'Dramatic landscapes' },
    { use: 'Composite work', benefit: 'Place subjects anywhere' },
    { use: 'Social media', benefit: 'Consistent look' }
  ];

  const tips = [
    'Shoot for good edges',
    'Hair is challenging',
    'Check edge quality',
    'Match lighting carefully',
    'Shadows matter',
    'Color grade to match',
    'Don\'t over-use',
    'Natural > fake'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ AI Backgrounds</h1>
        <p className="text-gray-400 mb-8">Remove and replace backgrounds</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🛠️ Background Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-cyan-400">{t.tool}: {t.cost}</div>
                <div className="text-gray-500">{t.type}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">💡 Use Cases</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{u.use}</span>
                <span className="text-gray-500">{u.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Background Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}