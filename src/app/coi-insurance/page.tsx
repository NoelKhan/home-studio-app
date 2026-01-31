'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function COIInsurancePage() {
  const coverage = [
    { type: 'General liability', covers: 'Third-party injury' },
    { type: 'Equipment', covers: 'Gear theft/damage' },
    { type: 'Professional liability', covers: 'Errors/omissions' },
    { type: 'COI (Certificate)', covers: 'Venue requirement' }
  ];

  const providers = [
    { provider: 'Hill & Usher', specialty: 'Photo focused' },
    { provider: 'Full Frame', specialty: 'Photo industry' },
    { provider: 'TCP (Camera)', specialty: 'Equipment' },
    { provider: 'Package Photo', specialty: 'All-in-one' }
  ];

  const tips = [
    'Venues require COI',
    'Add additional insured',
    'Get quotes annually',
    'Review coverage limits',
    'Equipment scheduled',
    'Worldwide coverage',
    'Event-specific options',
    'Bundle for savings'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛡️ COI & Insurance</h1>
        <p className="text-gray-400 mb-8">Protect your business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Coverage Types</h2>
            {coverage.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{c.type}</span>
                <span className="text-gray-400">{c.covers}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🏢 Providers</h2>
            {providers.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{p.provider}</span>
                <span className="text-gray-400">{p.specialty}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Insurance Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}