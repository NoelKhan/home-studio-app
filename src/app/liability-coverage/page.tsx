'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LiabilityCoveragePage() {
  const coverage = [
    { type: 'Bodily injury', covers: 'Client/third-party injury' },
    { type: 'Property damage', covers: 'Client/venue damage' },
    { type: 'Personal injury', covers: 'Slander, defamation' },
    { type: 'Products liability', covers: 'Sold photo products' },
    { type: 'Completed operations', covers: 'Post-delivery claims' }
  ];

  const scenarios = [
    { scenario: 'Trip over equipment', result: 'Bodily injury claim' },
    { scenario: 'Damage venue', result: 'Property damage claim' },
    { scenario: 'Light starts fire', result: 'Major liability' },
    { scenario: 'Privacy violation', result: 'Personal injury' },
    { scenario: 'Defective print', result: 'Products liability' }
  ];

  const tips = [
    'Minimum $1M coverage',
    '$2M often recommended',
    'Venues require proof',
    'Get COI for each job',
    'Additional insured options',
    'Read exclusions carefully',
    'Annual review coverage',
    'Pay yearly save money'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚠️ Liability Coverage</h1>
        <p className="text-gray-400 mb-8">Protecting against claims</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🛡️ Coverage Types</h2>
            {coverage.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{c.type}</span>
                <span className="text-gray-500">{c.covers}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">⚡ Risk Scenarios</h2>
            {scenarios.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.scenario}</span>
                <span className="text-gray-500">{s.result}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Liability Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}