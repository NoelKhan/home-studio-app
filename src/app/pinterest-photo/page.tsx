'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PinterestPhotoPage() {
  const boards = [
    { board: 'Portfolio by niche', example: 'Wedding, Portrait, etc.' },
    { board: 'Inspiration', example: 'Pose ideas, locations' },
    { board: 'Tips & tutorials', example: 'Photography how-tos' },
    { board: 'What to wear', example: 'Client prep' },
    { board: 'Behind the scenes', example: 'Process, gear' }
  ];

  const optimization = [
    { element: 'Rich pins', benefit: 'Enhanced metadata' },
    { element: 'Keywords', benefit: 'Search discoverability' },
    { element: 'Vertical images', benefit: '2:3 ratio performs best' },
    { element: 'Text overlays', benefit: 'Scroll-stopping' },
    { element: 'Consistent pinning', benefit: 'Algorithm rewards' }
  ];

  const tips = [
    'Pinterest = search engine',
    'Keywords in descriptions',
    'Vertical pins perform best',
    'Pin consistently daily',
    'Link to your website',
    'Use Tailwind for scheduling',
    'Create idea pins',
    'Optimize profile SEO'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📌 Pinterest for Photographers</h1>
        <p className="text-gray-400 mb-8">Visual search marketing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Board Ideas</h2>
            {boards.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{b.board}</span>
                <span className="text-gray-500">{b.example}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🔍 Optimization</h2>
            {optimization.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{o.element}</span>
                <span className="text-gray-500">{o.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pinterest Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}