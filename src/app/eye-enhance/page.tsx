'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EyeEnhancePage() {
  const techniques = [
    { technique: 'Brighten iris', method: 'Dodge/curves' },
    { technique: 'Add catchlight', method: 'White brush' },
    { technique: 'Sharpen', method: 'High pass' },
    { technique: 'Color pop', method: 'HSL/saturation' }
  ];

  const fixes = [
    { issue: 'Red eye', fix: 'Red eye tool' },
    { issue: 'Dark circles', fix: 'Lighten, color correct' },
    { issue: 'Bloodshot', fix: 'Desaturate red' },
    { issue: 'Dull eyes', fix: 'Add contrast' }
  ];

  const tips = [
    'Eyes are focal point',
    'Subtle enhancement',
    'Match both eyes',
    'Natural catchlights',
    'Don\'t over-brighten',
    'Keep texture',
    'Zoom to 100%',
    'Mask carefully'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👁️ Eye Enhancement</h1>
        <p className="text-gray-400 mb-8">Make eyes pop naturally</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">✨ Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.technique}</span>
                <span className="text-gray-400">{t.method}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔧 Common Fixes</h2>
            {fixes.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.issue}</span>
                <span className="text-gray-400">{f.fix}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Eye Enhancement Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}