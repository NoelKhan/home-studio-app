'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoshopPhotoPage() {
  const tools = [
    { tool: 'Camera Raw', use: 'RAW processing' },
    { tool: 'Healing brush', use: 'Retouching' },
    { tool: 'Layers', use: 'Non-destructive' },
    { tool: 'Actions', use: 'Batch automation' }
  ];

  const techniques = [
    { technique: 'Frequency separation', for: 'Skin retouching' },
    { technique: 'Dodge & burn', for: 'Contouring' },
    { technique: 'Compositing', for: 'Creative work' },
    { technique: 'Smart objects', for: 'Flexibility' }
  ];

  const tips = [
    'Use Smart Objects',
    'Learn layer masks',
    'Actions automate tasks',
    'Camera Raw Filter powerful',
    'Non-destructive workflow',
    'Adjustment layers',
    'Content-aware fill',
    'Generative Fill AI'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Photoshop for Photos</h1>
        <p className="text-gray-400 mb-8">Advanced photo editing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🛠️ Essential Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tool}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎨 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.technique}</span>
                <span className="text-gray-400">{t.for}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Photoshop Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}