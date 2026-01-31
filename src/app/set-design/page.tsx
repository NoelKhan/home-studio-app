'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SetDesignPage() {
  const elements = [
    { element: 'Background', role: 'Sets tone, context' },
    { element: 'Foreground', role: 'Adds depth, interest' },
    { element: 'Lighting', role: 'Creates mood, dimension' },
    { element: 'Props', role: 'Tells the story' },
    { element: 'Color Palette', role: 'Unifies the look' }
  ];

  const styles = [
    { style: 'Minimalist', desc: 'Clean, simple, subject focus' },
    { style: 'Layered', desc: 'Multiple depths, rich' },
    { style: 'Environmental', desc: 'Real location, context' },
    { style: 'Studio', desc: 'Controlled, clean' },
    { style: 'Themed', desc: 'Conceptual, story-driven' }
  ];

  const tips = [
    'Plan set before shoot day',
    'Consider camera angle in design',
    'Remove distracting elements',
    'Build depth with layers',
    'Use color theory intentionally',
    'Safety-pin and tape are friends',
    'Step back and evaluate',
    'Document setups for recreation'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Set Design</h1>
        <p className="text-gray-400 mb-8">Create compelling photo environments</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🧱 Set Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.element}</span>
                <span className="text-gray-400">{e.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎬 Set Styles</h2>
            {styles.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400 font-semibold">{s.style}</span>
                <p className="text-xs text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Set Design Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}