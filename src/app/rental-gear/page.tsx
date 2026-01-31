'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RentalGearPage() {
  const services = [
    { service: 'LensRentals', pros: 'Huge selection' },
    { service: 'BorrowLenses', pros: 'Good prices' },
    { service: 'ShareGrid', pros: 'Peer to peer' },
    { service: 'Local camera shop', pros: 'Same day pickup' }
  ];

  const when = [
    { reason: 'Special event', example: 'Wedding, sports' },
    { reason: 'Try before buy', example: 'New lens test' },
    { reason: 'One-time need', example: 'Specialty gear' },
    { reason: 'Backup gear', example: 'Critical shoot' }
  ];

  const tips = [
    'Book early for popular gear',
    'Add insurance',
    'Inspect on arrival',
    'Document any issues',
    'Test immediately',
    'Return on time',
    'Consider shipping time',
    'Read rental agreement'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Rental Gear</h1>
        <p className="text-gray-400 mb-8">Try before you buy</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🏪 Services</h2>
            {services.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.service}</span>
                <span className="text-gray-400">{s.pros}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🤔 When to Rent</h2>
            {when.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{w.reason}</span>
                <span className="text-gray-400">{w.example}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Rental Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}