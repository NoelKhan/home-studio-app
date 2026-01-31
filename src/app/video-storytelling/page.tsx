'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoStorytellingPage() {
  const structure = [
    { element: 'Opening', purpose: 'Hook, establish' },
    { element: 'Rising action', purpose: 'Build tension' },
    { element: 'Climax', purpose: 'Peak moment' },
    { element: 'Resolution', purpose: 'Conclusion' },
    { element: 'Call to action', purpose: 'Engage viewer' }
  ];

  const techniques = [
    { tech: 'Show don\'t tell', effect: 'Visual storytelling' },
    { tech: 'Conflict', effect: 'Engagement, tension' },
    { tech: 'Character', effect: 'Emotional connection' },
    { tech: 'Pacing', effect: 'Rhythm, flow' },
    { tech: 'Surprise', effect: 'Memorable moments' }
  ];

  const tips = [
    'Start with why',
    'Hook in first 5 seconds',
    'Build emotional arc',
    'Use visuals to tell',
    'Create conflict',
    'Resolve satisfyingly',
    'Edit for pacing',
    'End with impact'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📖 Video Storytelling</h1>
        <p className="text-gray-400 mb-8">Narrative through motion</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Structure</h2>
            {structure.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.element}</span>
                <span className="text-gray-500">{s.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Story Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}