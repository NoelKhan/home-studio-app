'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ConceptualPhotoPage() {
  const elements = [
    { element: 'Concept/idea', role: 'Central message or theme' },
    { element: 'Symbolism', role: 'Objects represent ideas' },
    { element: 'Narrative', role: 'Story or sequence' },
    { element: 'Emotion', role: 'Evoke feelings' },
    { element: 'Surrealism', role: 'Bend reality' },
    { element: 'Metaphor', role: 'Visual comparison' }
  ];

  const process = [
    { step: 'Brainstorm', action: 'Write ideas, mind map' },
    { step: 'Mood board', action: 'Collect references' },
    { step: 'Plan shoot', action: 'Props, location, model' },
    { step: 'Capture', action: 'Multiple variations' },
    { step: 'Post-process', action: 'Enhance the concept' }
  ];

  const tips = [
    'Start with an emotion',
    'Sketch ideas first',
    'Props tell stories',
    'Less can be more',
    'Experiment freely',
    'Multiple interpretations OK',
    'Study other artists',
    'Personal projects matter'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💭 Conceptual Photography</h1>
        <p className="text-gray-400 mb-8">Ideas made visual</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🎨 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{e.element}</span>
                <span className="text-gray-500">{e.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Process</h2>
            {process.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{i+1}. {p.step}</span>
                <span className="text-gray-500">{p.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Conceptual Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}