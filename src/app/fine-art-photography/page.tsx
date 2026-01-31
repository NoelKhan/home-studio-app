'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FineArtPhotographyPage() {
  const characteristics = [
    { aspect: 'Artist vision', focus: 'Personal expression' },
    { aspect: 'Limited editions', focus: 'Scarcity value' },
    { aspect: 'Print quality', focus: 'Archival materials' },
    { aspect: 'Presentation', focus: 'Museum quality' },
    { aspect: 'Conceptual depth', focus: 'Beyond documentation' }
  ];

  const artists = [
    { artist: 'Andreas Gursky', style: 'Large scale landscapes' },
    { artist: 'Cindy Sherman', style: 'Conceptual portraits' },
    { artist: 'Jeff Wall', style: 'Lightbox tableaux' },
    { artist: 'Nan Goldin', style: 'Intimate documentary' },
    { artist: 'Hiroshi Sugimoto', style: 'Minimalist seascapes' }
  ];

  const tips = [
    'Develop unique vision',
    'Create cohesive bodies',
    'Master printing',
    'Study art history',
    'Build gallery relationships',
    'Price for collectors',
    'Document provenance',
    'Think long-term'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Fine Art Photography</h1>
        <p className="text-gray-400 mb-8">Photography as art</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">✨ Characteristics</h2>
            {characteristics.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{c.aspect}</span>
                <span className="text-gray-500">{c.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🌟 Notable Artists</h2>
            {artists.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{a.artist}</span>
                <span className="text-gray-500">{a.style}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fine Art Path</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}