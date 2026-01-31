'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BrollTechniquesPage() {
  const types = [
    { type: 'Establishing', purpose: 'Set location, context' },
    { type: 'Detail shots', purpose: 'Close-up elements' },
    { type: 'Action shots', purpose: 'Movement, activity' },
    { type: 'Atmosphere', purpose: 'Mood, environment' },
    { type: 'Cutaways', purpose: 'Cover edits' }
  ];

  const techniques = [
    { tech: 'Variety', tip: 'Wide, medium, close' },
    { tech: 'Movement', tip: 'Slides, pans, tilts' },
    { tech: 'Depth', tip: 'Foreground interest' },
    { tech: 'Duration', tip: '5-10 seconds each' },
    { tech: 'Overlap', tip: 'Shoot extra for editing' }
  ];

  const tips = [
    'Shoot more than needed',
    'Vary shot sizes',
    'Add movement',
    'Hold shots steady',
    'Look for details',
    'Capture atmosphere',
    'Think about edit',
    'Match main footage'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎬 B-Roll Techniques</h1>
        <p className="text-gray-400 mb-8">Supporting footage</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📹 B-Roll Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.type}</span>
                <span className="text-gray-500">{t.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.tech}</span>
                <span className="text-gray-500">{t.tip}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 B-Roll Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}