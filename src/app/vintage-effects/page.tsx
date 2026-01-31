'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VintageEffectsPage() {
  const styles = [
    { style: 'Film emulation', look: 'Kodak, Fuji, Ilford' },
    { style: 'Cross-process', look: 'Shifted colors, contrast' },
    { style: 'Faded', look: 'Lifted blacks, low contrast' },
    { style: 'Sepia/cyanotype', look: 'Toned monochrome' },
    { style: 'Grain', look: 'Film texture' }
  ];

  const techniques = [
    { tech: 'Color grading', tool: 'Curves, split toning' },
    { tech: 'Grain addition', tool: 'Noise, overlays' },
    { tech: 'Vignetting', tool: 'Dark edges' },
    { tech: 'Light leaks', tool: 'Overlays, blending' },
    { tech: 'Texture overlays', tool: 'Paper, scratches' }
  ];

  const tips = [
    'Study actual film',
    'Subtle usually better',
    'Match grain to ISO',
    'Consistent editing',
    'Create presets',
    'Don\'t overdo effects',
    'Consider the subject',
    'Print for best effect'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Vintage Effects</h1>
        <p className="text-gray-400 mb-8">Retro aesthetics</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🎞️ Styles</h2>
            {styles.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.style}</span>
                <span className="text-gray-500">{s.look}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{t.tech}</span>
                <span className="text-gray-500">{t.tool}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Vintage Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}