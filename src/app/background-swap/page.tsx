'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BackgroundSwapPage() {
  const tools = [
    { tool: 'Select Subject', use: 'AI one-click' },
    { tool: 'Select and Mask', use: 'Refine edges' },
    { tool: 'Quick Selection', use: 'Manual control' },
    { tool: 'Pen tool', use: 'Precise paths' }
  ];

  const considerations = [
    { aspect: 'Lighting match', importance: 'Critical' },
    { aspect: 'Perspective', importance: 'High' },
    { aspect: 'Color temp', importance: 'High' },
    { aspect: 'Edge refinement', importance: 'Medium' }
  ];

  const tips = [
    'Match light direction',
    'Add shadows for realism',
    'Color grade together',
    'Refine edge with mask',
    'Blur BG appropriately',
    'Check hair edges',
    'Use layer styles',
    'Add subtle noise'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Background Swap</h1>
        <p className="text-gray-400 mb-8">Replace backgrounds seamlessly</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🛠️ Selection Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.tool}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚡ Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.aspect}</span>
                <span className="text-gray-400">{c.importance}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Compositing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}