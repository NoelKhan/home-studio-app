'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InsuranceTipsPage() {
  const types = [
    { type: 'Equipment', covers: 'Gear damage/theft' },
    { type: 'Liability', covers: 'Third-party claims' },
    { type: 'Professional', covers: 'Errors/omissions' },
    { type: 'Business', covers: 'General operations' },
    { type: 'Event', covers: 'Specific shoots' }
  ];

  const providers = [
    { provider: 'TCP', focus: 'Photography specific' },
    { provider: 'Hill & Usher', focus: 'Photo/video' },
    { provider: 'Full Frame', focus: 'Photographers' },
    { provider: 'Package Choice', focus: 'Photo gear' }
  ];

  const tips = [
    'Get liability minimum',
    'List all equipment',
    'Update annually',
    'Keep receipts',
    'Read policy carefully',
    'Understand exclusions',
    'Compare multiple quotes',
    'Consider bundling'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛡️ Insurance Tips</h1>
        <p className="text-gray-400 mb-8">Protect your business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Insurance Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.type}</span>
                <span className="text-gray-400">{t.covers}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🏢 Providers</h2>
            {providers.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.provider}</span>
                <span className="text-gray-400">{p.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Insurance Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}