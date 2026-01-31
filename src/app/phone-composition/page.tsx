'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhoneCompositionPage() {
  const rules = [
    { rule: 'Rule of thirds', application: 'Grid overlay' },
    { rule: 'Leading lines', application: 'Guide the eye' },
    { rule: 'Symmetry', application: 'Centered subjects' },
    { rule: 'Framing', application: 'Natural frames' },
    { rule: 'Negative space', application: 'Simplicity' }
  ];

  const techniques = [
    { tech: 'Get low', effect: 'Unique perspective' },
    { tech: 'Get high', effect: 'Overhead view' },
    { tech: 'Fill frame', effect: 'Impact, detail' },
    { tech: 'Add depth', effect: 'Foreground elements' },
    { tech: 'Simplify', effect: 'Clean backgrounds' }
  ];

  const tips = [
    'Use grid overlay',
    'Move your feet',
    'Try different angles',
    'Look for light',
    'Simplify backgrounds',
    'Add foreground interest',
    'Frame your subject',
    'Take many shots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📐 Phone Composition</h1>
        <p className="text-gray-400 mb-8">Mobile framing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📋 Rules</h2>
            {rules.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{r.rule}</span>
                <span className="text-gray-500">{r.application}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Composition Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}