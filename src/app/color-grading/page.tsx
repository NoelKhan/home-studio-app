'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ColorGradingPage() {
  const tools = [
    { tool: 'Color wheels', use: 'Shadow/mid/highlight' },
    { tool: 'HSL panel', use: 'Individual colors' },
    { tool: 'Color lookup', use: 'LUT application' },
    { tool: 'Selective color', use: 'Fine tuning' }
  ];

  const looks = [
    { look: 'Teal & orange', style: 'Cinematic' },
    { look: 'Warm highlights', style: 'Golden hour' },
    { look: 'Cool shadows', style: 'Moody' },
    { look: 'Muted colors', style: 'Film-like' }
  ];

  const tips = [
    'Start with exposure',
    'Complementary colors',
    'Subtle shifts work best',
    'Match the mood',
    'Consistency in series',
    'Use reference images',
    'Create presets/LUTs',
    'Check skin tones'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Color Grading</h1>
        <p className="text-gray-400 mb-8">Create mood through color</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.tool}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🎬 Popular Looks</h2>
            {looks.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{l.look}</span>
                <span className="text-gray-400">{l.style}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Grading Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}