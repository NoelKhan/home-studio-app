'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ConceptualPhotographyPage() {
  const approaches = [
    { approach: 'Staged scenes', focus: 'Constructed reality' },
    { approach: 'Self-portraiture', focus: 'Identity exploration' },
    { approach: 'Typologies', focus: 'Systematic comparison' },
    { approach: 'Appropriation', focus: 'Recontextualizing' },
    { approach: 'Mixed media', focus: 'Beyond pure photo' }
  ];

  const artists = [
    { artist: 'John Baldessari', style: 'Text and image' },
    { artist: 'Barbara Kruger', style: 'Media critique' },
    { artist: 'Sophie Calle', style: 'Personal narratives' },
    { artist: 'Thomas Ruff', style: 'Systematic portraits' },
    { artist: 'Duane Michals', style: 'Sequences, text' }
  ];

  const tips = [
    'Idea before image',
    'Challenge conventions',
    'Research art history',
    'Develop concept fully',
    'Execution matters',
    'Artist statement crucial',
    'Context informs meaning',
    'Question photography itself'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💭 Conceptual Photography</h1>
        <p className="text-gray-400 mb-8">Ideas over aesthetics</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎯 Approaches</h2>
            {approaches.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{a.approach}</span>
                <span className="text-gray-500">{a.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🌟 Key Artists</h2>
            {artists.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{a.artist}</span>
                <span className="text-gray-500">{a.style}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Conceptual Thinking</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}