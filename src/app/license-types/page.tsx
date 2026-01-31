'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LicenseTypesPage() {
  const types = [
    { type: 'Rights Managed', desc: 'Specific use, priced by use' },
    { type: 'Royalty Free', desc: 'One-time fee, multiple uses' },
    { type: 'Exclusive', desc: 'Only buyer can use' },
    { type: 'Non-Exclusive', desc: 'Multiple buyers allowed' },
    { type: 'Creative Commons', desc: 'Free with conditions' },
    { type: 'Editorial Only', desc: 'News/education only' }
  ];

  const considerations = [
    { factor: 'Use Type', affects: 'Price, restrictions' },
    { factor: 'Duration', affects: 'How long valid' },
    { factor: 'Territory', affects: 'Where usable' },
    { factor: 'Exclusivity', affects: 'Price premium' }
  ];

  const tips = [
    'Match license to use',
    'Price by value',
    'Be specific in terms',
    'Document everything',
    'Review before signing',
    'Track licenses issued',
    'Update pricing regularly',
    'Consider tiered options'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📃 License Types</h1>
        <p className="text-gray-400 mb-8">Ways to license your work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📋 License Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-indigo-400">{t.type}</span>
                <p className="text-xs text-gray-400">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔍 Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.factor}</span>
                <span className="text-gray-400">{c.affects}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Licensing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}