'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiEditingPage() {
  const tools = [
    { tool: 'Luminar Neo', strength: 'All-in-one AI' },
    { tool: 'Topaz Photo AI', strength: 'Enhancement suite' },
    { tool: 'Adobe Firefly', strength: 'Creative fills' },
    { tool: 'Photoshop AI', strength: 'Neural filters' }
  ];

  const features = [
    { feature: 'Auto enhance', saves: 'Quick fixes' },
    { feature: 'Object removal', saves: 'Clean up shots' },
    { feature: 'Sky replacement', saves: 'Weather independent' },
    { feature: 'Portrait retouch', saves: 'Skin/eyes/teeth' }
  ];

  const tips = [
    'AI assists, doesn\'t replace skill',
    'Start with good photo',
    'Subtle results often better',
    'Learn manual first',
    'Quality varies by tool',
    'Check for artifacts',
    'Ethics matter',
    'Don\'t over-rely'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤖 AI Editing</h1>
        <p className="text-gray-400 mb-8">AI-powered photo editing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🛠️ AI Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tool}</span>
                <span className="text-gray-400">{t.strength}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{f.feature}</span>
                <span className="text-gray-400">{f.saves}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 AI Editing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}