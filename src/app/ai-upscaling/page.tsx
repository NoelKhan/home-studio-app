'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiUpscalingPage() {
  const tools = [
    { tool: 'Topaz Gigapixel AI', quality: 'Best overall' },
    { tool: 'ON1 Resize AI', quality: 'Great detail' },
    { tool: 'Adobe Enhance', quality: 'Good, integrated' },
    { tool: 'Upscayl (free)', quality: 'Open source option' }
  ];

  const uses = [
    { use: 'Large prints', benefit: 'More resolution' },
    { use: 'Crop recovery', benefit: 'Maintain quality' },
    { use: 'Old photo restore', benefit: 'Add detail' },
    { use: 'Web to print', benefit: 'Size upgrade' }
  ];

  const tips = [
    'Best with clean source',
    'Can\'t add true detail',
    'Check faces closely',
    '2-4x is realistic',
    'Higher takes longer',
    'Export at full quality',
    'Compare tools',
    'Test before big jobs'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📐 AI Upscaling</h1>
        <p className="text-gray-400 mb-8">Enlarge without losing quality</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.tool}</span>
                <span className="text-gray-400">{t.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">💼 Use Cases</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{u.use}</span>
                <span className="text-gray-400">{u.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Upscaling Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}