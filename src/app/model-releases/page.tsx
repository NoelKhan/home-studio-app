'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ModelReleasesPage() {
  const types = [
    { type: 'Adult release', use: 'Commercial/editorial' },
    { type: 'Minor release', use: 'Children (parent signs)' },
    { type: 'Property release', use: 'Private property' },
    { type: 'Group release', use: 'Multiple subjects' }
  ];

  const elements = [
    { element: 'Subject identification', why: 'Legal clarity' },
    { element: 'Usage scope', why: 'Define where used' },
    { element: 'Compensation', why: 'Payment details' },
    { element: 'Duration', why: 'Time period' }
  ];

  const tips = [
    'Get before shooting',
    'Keep organized records',
    'Explain to subjects',
    'Different release per use',
    'Digital signatures OK',
    'Include photographer info',
    'Specify territories',
    'Store securely'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✍️ Model Releases</h1>
        <p className="text-gray-400 mb-8">Legal permission for photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📄 Release Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.type}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{e.element}</span>
                <span className="text-gray-400">{e.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Release Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}