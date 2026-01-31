'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FineArtPage() {
  const elements = [
    { element: 'Concept/theme', role: 'Foundation' },
    { element: 'Composition', role: 'Visual structure' },
    { element: 'Lighting', role: 'Mood/emotion' },
    { element: 'Post-processing', role: 'Artistic vision' }
  ];

  const styles = [
    { style: 'Classical', influence: 'Rembrandt lighting' },
    { style: 'Contemporary', influence: 'Minimal, clean' },
    { style: 'Romantic', influence: 'Soft, dreamy' },
    { style: 'Dark art', influence: 'Moody, dramatic' }
  ];

  const tips = [
    'Develop your vision',
    'Study art history',
    'Create with intention',
    'Tell a story',
    'Embrace your style',
    'Print for galleries',
    'Limited editions',
    'Artist statements'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Fine Art Photography</h1>
        <p className="text-gray-400 mb-8">Create gallery-worthy work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🖼️ Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{e.element}</span>
                <span className="text-gray-400">{e.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🎭 Styles</h2>
            {styles.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.style}</span>
                <span className="text-gray-400">{s.influence}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fine Art Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}