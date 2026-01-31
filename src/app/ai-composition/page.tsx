'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiCompositionPage() {
  const features = [
    { feature: 'Auto crop suggestions', effect: 'Better framing' },
    { feature: 'Subject detection', effect: 'Identify focus' },
    { feature: 'Horizon straighten', effect: 'Auto level' },
    { feature: 'Composition guides', effect: 'Rule suggestions' }
  ];

  const tools = [
    { tool: 'Lightroom AI', feature: 'Auto crop, level' },
    { tool: 'Google Photos', feature: 'Suggested crops' },
    { tool: 'Apple Photos', feature: 'Auto straighten' },
    { tool: 'Arsenal 2', feature: 'In-camera AI' }
  ];

  const tips = [
    'AI suggests, you decide',
    'Helps with bulk editing',
    'Learn why AI suggests',
    'Sometimes rule-breaking good',
    'Check crop closely',
    'Custom ratios matter',
    'AI finds subjects well',
    'Teaching tool for beginners'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📐 AI Composition</h1>
        <p className="text-gray-400 mb-8">Intelligent framing assistance</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{f.feature}</span>
                <span className="text-gray-400">{f.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.tool}</span>
                <span className="text-gray-400">{t.feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 AI Composition Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}