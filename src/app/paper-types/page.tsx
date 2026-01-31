'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PaperTypesPage() {
  const papers = [
    { type: 'Glossy', finish: 'High shine', best: 'Vivid colors' },
    { type: 'Lustre', finish: 'Semi-gloss', best: 'Most versatile' },
    { type: 'Matte', finish: 'No shine', best: 'Fine art, B&W' },
    { type: 'Pearl', finish: 'Soft sheen', best: 'Portraits' },
    { type: 'Metallic', finish: 'Metallic sheen', best: 'Vibrant images' },
    { type: 'Fine Art', finish: 'Textured', best: 'Gallery prints' }
  ];

  const considerations = [
    { factor: 'Viewing distance', why: 'Glossy at close, matte at far' },
    { factor: 'Lighting', why: 'Glossy reflects, matte doesn\'t' },
    { factor: 'Subject', why: 'B&W on matte, color on lustre' },
    { factor: 'Display', why: 'Consider frame glass' },
    { factor: 'Longevity', why: 'Archival quality' }
  ];

  const tips = [
    'Lustre is safest choice',
    'Matte for B&W fine art',
    'Metallic pops but polarizing',
    'Consider viewing conditions',
    'Order paper samples first',
    'Fine art needs specific handling',
    'Glossy shows fingerprints',
    'Match paper to image mood'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📄 Paper Types</h1>
        <p className="text-gray-400 mb-8">Print paper selection guide</p>

        <h2 className="text-2xl font-bold mb-4">📋 Paper Options</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {papers.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-amber-400">{p.type}</h3>
              <p className="text-sm text-gray-400">{p.finish}</p>
              <p className="text-xs text-cyan-400">Best: {p.best}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🤔 Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-amber-400 font-semibold">{c.factor}</span>
                <p className="text-xs text-gray-400">{c.why}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Paper Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}