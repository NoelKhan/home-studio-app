'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BrandPhotoPage() {
  const brandElements = [
    { element: 'Color Palette', consistency: 'Match brand colors exactly' },
    { element: 'Typography', consistency: 'Use brand fonts in graphics' },
    { element: 'Lighting Style', consistency: 'Same mood across all' },
    { element: 'Props/Styling', consistency: 'Aligned with brand personality' },
    { element: 'Models', consistency: 'Represent target audience' }
  ];

  const deliverables = [
    { type: 'Hero Images', use: 'Website homepage, ads' },
    { type: 'Product Shots', use: 'E-commerce, catalog' },
    { type: 'Lifestyle', use: 'Social media, blog' },
    { type: 'Team/Culture', use: 'About page, careers' },
    { type: 'Behind Scenes', use: 'Authenticity content' }
  ];

  const tips = [
    'Get brand guidelines first',
    'Create shot list with client',
    'Mood board for alignment',
    'Consistent editing style',
    'Document lighting setups',
    'Create reusable templates',
    'Consider all platforms',
    'Deliver multiple crops'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏷️ Brand Photography</h1>
        <p className="text-gray-400 mb-8">Create cohesive visual brand identity</p>

        <h2 className="text-2xl font-bold mb-4">🎨 Brand Consistency</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {brandElements.map((b, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-pink-400">{b.element}</h3>
              <p className="text-sm text-gray-400">{b.consistency}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Common Deliverables</h2>
            {deliverables.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{d.type}</span>
                <span className="text-gray-400">{d.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Brand Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}