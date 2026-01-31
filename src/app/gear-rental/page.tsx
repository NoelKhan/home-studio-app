'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GearRentalPage() {
  const whyRent = [
    { reason: 'Try before buying', benefit: 'Test equipment' },
    { reason: 'Special occasions', benefit: 'One-time need' },
    { reason: 'Backup gear', benefit: 'Redundancy' },
    { reason: 'Travel light', benefit: 'Ship to location' }
  ];

  const renters = [
    { name: 'LensRentals', specialty: 'Wide selection' },
    { name: 'BorrowLenses', specialty: 'Fast shipping' },
    { name: 'LensProToGo', specialty: 'Video gear' },
    { name: 'Local shops', specialty: 'Same-day pickup' }
  ];

  const tips = [
    'Book early for busy times',
    'Check rental insurance',
    'Inspect on arrival',
    'Document any issues',
    'Return on time',
    'Keep original packaging',
    'Test immediately',
    'Compare prices'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Gear Rental</h1>
        <p className="text-gray-400 mb-8">Rent specialized equipment</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">❓ Why Rent</h2>
            {whyRent.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{w.reason}</span>
                <span className="text-gray-400">{w.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🏪 Rental Companies</h2>
            {renters.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{r.name}</span>
                <span className="text-gray-400">{r.specialty}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Rental Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}