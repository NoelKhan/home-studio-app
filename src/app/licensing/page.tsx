'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LicensingPage() {
  const types = [
    { type: 'Rights Managed', use: 'Specific use, time, region' },
    { type: 'Royalty Free', use: 'Multiple uses, one fee' },
    { type: 'Editorial', use: 'News, education only' },
    { type: 'Exclusive', use: 'One buyer owns it' }
  ];

  const factors = [
    { factor: 'Usage type', example: 'Web vs print' },
    { factor: 'Audience size', example: 'Local vs national' },
    { factor: 'Duration', example: '1 year vs perpetual' },
    { factor: 'Exclusivity', example: 'Shared vs exclusive' }
  ];

  const tips = [
    'License separately from shoot',
    'Specify usage clearly',
    'Time limits protect value',
    'Exclusive = premium price',
    'Keep usage records',
    'Watermark until paid',
    'Understand stock sites',
    'Value increases with reach'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📄 Licensing</h1>
        <p className="text-gray-400 mb-8">Understand image rights</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 License Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.type}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">💰 Pricing Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{f.factor}</span>
                <span className="text-gray-400">{f.example}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Licensing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}