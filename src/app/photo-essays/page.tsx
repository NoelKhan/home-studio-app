'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoEssaysPage() {
  const structure = [
    { part: 'Introduction', purpose: 'Hook, establish theme' },
    { part: 'Development', purpose: 'Build story, layers' },
    { part: 'Climax', purpose: 'Key moment, revelation' },
    { part: 'Resolution', purpose: 'Conclusion, reflection' },
    { part: 'Text/captions', purpose: 'Context, voice' }
  ];

  const types = [
    { type: 'Narrative', focus: 'Story arc, sequence' },
    { type: 'Thematic', focus: 'Exploring a topic' },
    { type: 'Compare/contrast', focus: 'Juxtapositions' },
    { type: 'Day in life', focus: 'Time-based' },
    { type: 'Opinion', focus: 'Point of view' }
  ];

  const tips = [
    'Strong opening image',
    'Consistent vision',
    'Vary compositions',
    'Include captions',
    'Edit to essentials',
    'Flow matters',
    'Strong closer',
    'Test on others'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Photo Essays</h1>
        <p className="text-gray-400 mb-8">Long-form visual stories</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Structure</h2>
            {structure.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.part}</span>
                <span className="text-gray-500">{s.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📚 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.type}</span>
                <span className="text-gray-500">{t.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Essay Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}