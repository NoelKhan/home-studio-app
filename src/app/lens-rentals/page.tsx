'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LensRentalsPage() {
  const providers = [
    { provider: 'LensRentals', strength: 'Huge selection' },
    { provider: 'BorrowLenses', strength: 'Good service' },
    { provider: 'LensProToGo', strength: 'Quick shipping' },
    { provider: 'ShareGrid', strength: 'P2P rental' },
    { provider: 'Local shops', strength: 'Same-day pickup' }
  ];

  const reasons = [
    { reason: 'Try before buying', benefit: 'Test fit' },
    { reason: 'Special projects', benefit: 'Specific needs' },
    { reason: 'Travel light', benefit: 'Rent destination' },
    { reason: 'Expensive gear', benefit: 'Access without cost' },
    { reason: 'Backup equipment', benefit: 'Emergency coverage' }
  ];

  const tips = [
    'Book early for popular gear',
    'Check insurance options',
    'Inspect on arrival',
    'Document any issues',
    'Return on time',
    'Read rental policies',
    'Compare prices',
    'Build relationship'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Lens Rentals</h1>
        <p className="text-gray-400 mb-8">Access any lens</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🏢 Providers</h2>
            {providers.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{p.provider}</span>
                <span className="text-gray-500">{p.strength}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">💡 Why Rent</h2>
            {reasons.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{r.reason}</span>
                <span className="text-gray-500">{r.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Rental Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}