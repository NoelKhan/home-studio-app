'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeCompositionPage() {
  const rules = [
    { rule: 'Eye contact', impact: 'Connection, drama' },
    { rule: 'Rule of thirds', impact: 'Balanced placement' },
    { rule: 'Lead space', impact: 'Room to move/look' },
    { rule: 'Eye level', impact: 'Intimate perspective' },
    { rule: 'Clean background', impact: 'Subject isolation' }
  ];

  const elements = [
    { element: 'Catchlight', purpose: 'Life in eyes' },
    { element: 'Habitat', purpose: 'Environmental context' },
    { element: 'Behavior', purpose: 'Story telling' },
    { element: 'Light quality', purpose: 'Mood, dimension' },
    { element: 'Negative space', purpose: 'Breathing room' }
  ];

  const tips = [
    'Eyes are everything',
    'Shoot at eye level',
    'Leave space to look into',
    'Simplify backgrounds',
    'Catch light in eyes',
    'Tell a story',
    'Show behavior',
    'Context matters'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Wildlife Composition</h1>
        <p className="text-gray-400 mb-8">Framing nature</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📐 Composition Rules</h2>
            {rules.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{r.rule}</span>
                <span className="text-gray-500">{r.impact}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">✨ Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{e.element}</span>
                <span className="text-gray-500">{e.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Composition Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}