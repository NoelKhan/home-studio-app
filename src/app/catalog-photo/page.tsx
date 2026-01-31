'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CatalogPhotoPage() {
  const shotList = [
    { shot: 'Hero/Cover', specs: 'Full page, high impact' },
    { shot: 'Category Opener', specs: 'Set mood for section' },
    { shot: 'Product Grid', specs: 'Consistent angles, lighting' },
    { shot: 'Detail Insets', specs: 'Features, materials' },
    { shot: 'Lifestyle', specs: 'Context, aspirational' }
  ];

  const consistency = [
    { element: 'Lighting', standard: 'Same setup all products' },
    { element: 'Background', standard: 'White or brand color' },
    { element: 'Angle', standard: 'Same degree for category' },
    { element: 'Cropping', standard: 'Same frame percentage' },
    { element: 'Color Profile', standard: 'CMYK for print' }
  ];

  const tips = [
    'Plan spread layouts before shooting',
    'Shoot more than needed',
    'Maintain absolute consistency',
    'Consider bleed requirements',
    'Use consistent prop styling',
    'Document lighting diagrams',
    'Shoot tethered for review',
    'Create shot templates'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📖 Catalog Photography</h1>
        <p className="text-gray-400 mb-8">Professional print catalog imagery</p>

        <h2 className="text-2xl font-bold mb-4">📷 Shot Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {shotList.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.shot}</h3>
              <p className="text-sm text-gray-400">{s.specs}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎯 Consistency Standards</h2>
            {consistency.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.element}</span>
                <span className="text-gray-400">{c.standard}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Catalog Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}