'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InsuranceGuidePage() {
  const types = [
    { type: 'Homeowners rider', covers: 'Limited, cheap' },
    { type: 'Inland marine', covers: 'Full gear coverage' },
    { type: 'Professional policy', covers: 'Business use' },
    { type: 'Liability', covers: 'Damage to others' }
  ];

  const providers = [
    { provider: 'TCP (Hill & Usher)', focus: 'Photo specific' },
    { provider: 'PPA Insurance', focus: 'Professional' },
    { provider: 'Package Choice', focus: 'Comprehensive' },
    { provider: 'State Farm', focus: 'General inland' }
  ];

  const tips = [
    'Document all gear',
    'Keep receipts',
    'Serial numbers list',
    'Photo inventory',
    'Update coverage yearly',
    'Read exclusions carefully',
    'Worldwide coverage',
    'Replacement value not ACV'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛡️ Insurance Guide</h1>
        <p className="text-gray-400 mb-8">Protect your investment</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{t.type}</span>
                <span className="text-gray-400">{t.covers}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🏢 Providers</h2>
            {providers.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.provider}</span>
                <span className="text-gray-400">{p.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Insurance Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}