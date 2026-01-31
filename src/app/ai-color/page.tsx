'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiColorPage() {
  const features = [
    { feature: 'Auto white balance', effect: 'Fix color casts' },
    { feature: 'Color grading AI', effect: 'Style suggestions' },
    { feature: 'Match color', effect: 'Consistent series' },
    { feature: 'Colorize B&W', effect: 'Add realistic color' }
  ];

  const tools = [
    { tool: 'Lightroom AI', feature: 'Auto WB, match' },
    { tool: 'Luminar Neo', feature: 'Mood AI' },
    { tool: 'Palette.fm', feature: 'Colorize photos' },
    { tool: 'Hotpot.ai', feature: 'Photo colorizer' }
  ];

  const tips = [
    'AI suggestions starting point',
    'Adjust for personal style',
    'Consistency across series',
    'Check skin tones',
    'Monitor calibration matters',
    'Colorization estimates',
    'Match to reference',
    'Create presets from AI'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 AI Color</h1>
        <p className="text-gray-400 mb-8">AI-powered color correction</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.feature}</span>
                <span className="text-gray-400">{f.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.tool}</span>
                <span className="text-gray-400">{t.feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 AI Color Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}