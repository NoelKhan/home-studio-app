'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FrequencySepPage() {
  const layers = [
    { layer: 'High frequency', content: 'Texture, pores' },
    { layer: 'Low frequency', content: 'Color, tone' },
    { layer: 'Original', content: 'Backup' },
    { layer: 'Merged result', content: 'Final' }
  ];

  const steps = [
    { step: 'Duplicate 2x', tool: 'Ctrl/Cmd+J' },
    { step: 'Blur low layer', tool: 'Gaussian 3-10px' },
    { step: 'High pass', tool: 'Apply Image' },
    { step: 'Linear light blend', tool: 'Blend mode' }
  ];

  const tips = [
    'Blur radius = skin pore size',
    'Clone on high for texture',
    'Heal on low for tone',
    'Preserve natural texture',
    'Subtle is better',
    'Check zoom levels',
    'Create action',
    'Non-destructive always'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔬 Frequency Separation</h1>
        <p className="text-gray-400 mb-8">Separate texture from color</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📚 Layers</h2>
            {layers.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{l.layer}</span>
                <span className="text-gray-400">{l.content}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Steps</h2>
            {steps.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.step}</span>
                <span className="text-gray-400">{s.tool}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}