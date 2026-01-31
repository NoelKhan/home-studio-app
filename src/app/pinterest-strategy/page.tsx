'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PinterestStrategyPage() {
  const boards = [
    { board: 'Portfolio', content: 'Best work samples' },
    { board: 'Inspiration', content: 'Mood boards' },
    { board: 'Tips', content: 'Photography advice' },
    { board: 'Locations', content: 'Session spots' },
    { board: 'Style Guide', content: 'What to wear' }
  ];

  const optimization = [
    { element: 'Vertical Pins', ratio: '2:3 ratio' },
    { element: 'Keywords', ratio: 'In title + description' },
    { element: 'Link', ratio: 'To your website' },
    { element: 'Fresh Pins', ratio: 'New content weekly' },
    { element: 'Rich Pins', ratio: 'Enable for website' }
  ];

  const tips = [
    'Pinterest is a search engine',
    'Keywords in everything',
    'Vertical images perform best',
    'Link pins to your site',
    'Create pin templates',
    'Consistent pinning schedule',
    'Claim your website',
    'Use idea pins'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📌 Pinterest Strategy</h1>
        <p className="text-gray-400 mb-8">Visual discovery marketing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Board Ideas</h2>
            {boards.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{b.board}</span>
                <span className="text-gray-400">{b.content}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">⚙️ Optimization</h2>
            {optimization.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{o.element}</span>
                <span className="text-gray-400">{o.ratio}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pinterest Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}