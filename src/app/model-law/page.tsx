'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ModelLawPage() {
  const releases = [
    { type: 'Adult release', when: '18+ subjects' },
    { type: 'Minor release', when: 'Under 18, parent signs' },
    { type: 'Group release', when: 'Multiple subjects' },
    { type: 'Limited release', when: 'Specific use only' }
  ];

  const needs = [
    { use: 'Commercial ads', required: 'Always required' },
    { use: 'Editorial news', required: 'Generally not needed' },
    { use: 'Stock photos', required: 'Required' },
    { use: 'Art prints', required: 'Context dependent' }
  ];

  const tips = [
    'Get releases upfront',
    'Explain intended uses',
    'Keep copies safe',
    'Use digital signing',
    'Include consideration',
    'Be specific about rights',
    'Update for new uses',
    'Track expiration dates'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤 Model Law</h1>
        <p className="text-gray-400 mb-8">Releases and consent</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📝 Release Types</h2>
            {releases.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{r.type}</span>
                <span className="text-gray-400">{r.when}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🤔 When Needed?</h2>
            {needs.map((n, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{n.use}</span>
                <span className="text-gray-400">{n.required}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Model Release Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}