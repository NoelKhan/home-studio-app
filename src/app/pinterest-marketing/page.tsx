'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PinterestMarketingPage() {
  const boards = [
    { board: 'Portfolio', purpose: 'Best work showcase' },
    { board: 'Behind scenes', purpose: 'Process transparency' },
    { board: 'Inspiration', purpose: 'Mood boards' },
    { board: 'Tips & tricks', purpose: 'Value content' },
    { board: 'Client features', purpose: 'Social proof' }
  ];

  const optimize = [
    { element: 'Rich pins', benefit: 'More info displayed' },
    { element: 'Keywords', benefit: 'SEO searchability' },
    { element: 'Vertical images', benefit: 'Better engagement' },
    { element: 'Text overlay', benefit: 'Context on scroll' },
    { element: 'Consistent posting', benefit: 'Algorithm favor' }
  ];

  const tips = [
    'Pinterest is a search engine',
    'Long-tail keywords work',
    'Vertical images perform best',
    'Pin consistently daily',
    'Create fresh pins for old content',
    'Link to website',
    'SEO descriptions matter',
    'Great for driving traffic'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📌 Pinterest Marketing</h1>
        <p className="text-gray-400 mb-8">Visual search engine strategy</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📋 Board Ideas</h2>
            {boards.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{b.board}</span>
                <span className="text-gray-500">{b.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🔧 Optimization</h2>
            {optimize.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{o.element}</span>
                <span className="text-gray-500">{o.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pinterest Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}