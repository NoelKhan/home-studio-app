'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SchoolPhotoPage() {
  const types = [
    { type: 'Individual portrait', format: 'Traditional' },
    { type: 'Class group', format: 'Wide shot' },
    { type: 'Sports team', format: 'Formation' },
    { type: 'Yearbook candids', format: 'Documentary' }
  ];

  const setup = [
    { item: 'Backdrop stand', use: 'Consistent BG' },
    { item: 'Strobe lighting', use: 'Even exposure' },
    { item: 'Stool/posing block', use: 'Height control' },
    { item: 'Tethered laptop', use: 'Quick review' }
  ];

  const tips = [
    'Fast workflow essential',
    'Simple posing cues',
    'Check for blinks',
    'Hair/collar fixes',
    'Consistent framing',
    'Quick retouching later',
    'Parent ordering system',
    'Print packages ready'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📚 School Photos</h1>
        <p className="text-gray-400 mb-8">Volume photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📸 Photo Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-400">{t.format}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🛠️ Equipment</h2>
            {setup.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.item}</span>
                <span className="text-gray-400">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Volume Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}