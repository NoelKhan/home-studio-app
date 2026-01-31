'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiBackgroundPage() {
  const features = [
    { feature: 'Background removal', use: 'Isolate subject' },
    { feature: 'Sky replacement', use: 'Weather fix' },
    { feature: 'Background blur', use: 'Fake bokeh' },
    { feature: 'Generative fill', use: 'Extend scenes' }
  ];

  const tools = [
    { tool: 'Remove.bg', specialty: 'Quick removal' },
    { tool: 'Photoshop AI', specialty: 'Generative fill' },
    { tool: 'Luminar Neo', specialty: 'Sky replacement' },
    { tool: 'Canva', specialty: 'Easy background edit' }
  ];

  const tips = [
    'Clean edges matter',
    'Check hair details',
    'Match lighting',
    'Realistic shadows',
    'Color match important',
    'Perspective should match',
    'Subtle usually better',
    'Quality varies'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ AI Background</h1>
        <p className="text-gray-400 mb-8">Background manipulation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{t.tool}</span>
                <span className="text-gray-400">{t.specialty}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Background AI Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}