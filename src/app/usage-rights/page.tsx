'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UsageRightsPage() {
  const types = [
    { type: 'Personal Use', desc: 'Home display, gifts' },
    { type: 'Commercial Use', desc: 'Business promotion' },
    { type: 'Editorial Use', desc: 'News, education' },
    { type: 'Exclusive', desc: 'Only buyer uses' },
    { type: 'Non-Exclusive', desc: 'Multiple buyers' }
  ];

  const limits = [
    { limit: 'Duration', example: '1 year, perpetual' },
    { limit: 'Territory', example: 'US only, worldwide' },
    { limit: 'Media', example: 'Print, digital, all' },
    { limit: 'Quantity', example: 'Up to 5000 copies' },
    { limit: 'Size', example: 'Up to 8x10 print' }
  ];

  const tips = [
    'Define clearly upfront',
    'Put in writing',
    'Price by usage',
    'Retain copyright',
    'Specify limitations',
    'Review for each client',
    'Update for new uses',
    'Track usage grants'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📄 Usage Rights</h1>
        <p className="text-gray-400 mb-8">How images can be used</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 Usage Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400">{t.type}</span>
                <p className="text-xs text-gray-400">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🔒 Common Limits</h2>
            {limits.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{l.limit}</span>
                <span className="text-gray-400">{l.example}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Usage Rights Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}