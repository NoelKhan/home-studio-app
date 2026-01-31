'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GearInsurancePage() {
  const coverageTypes = [
    { type: 'Homeowners/Renters', covers: 'At home only, limited', note: 'May not cover business use' },
    { type: 'Inland Marine', covers: 'Equipment anywhere', note: 'Add to existing policy' },
    { type: 'Business Policy', covers: 'Full business protection', note: 'Includes liability' },
    { type: 'Annual Policy', covers: 'Year-round coverage', note: 'Most cost-effective' }
  ];

  const providers = [
    { provider: 'TCP (Hill & Usher)', specialty: 'Photography specific' },
    { provider: 'Package Choice', specialty: 'Customizable coverage' },
    { provider: 'Full Frame', specialty: 'Quick online quotes' },
    { provider: 'State Farm', specialty: 'Personal article floater' }
  ];

  const tips = [
    'Document all gear with photos/serials',
    'Keep receipts for proof of value',
    'Update coverage when buying new gear',
    'Understand deductibles and limits',
    'Get liability coverage for client work',
    'Review policy annually'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛡️ Gear Insurance</h1>
        <p className="text-gray-400 mb-8">Protect your equipment investment</p>

        <h2 className="text-2xl font-bold mb-4">📋 Coverage Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {coverageTypes.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.type}</h3>
              <p className="text-sm text-cyan-400">Covers: {c.covers}</p>
              <p className="text-xs text-yellow-400">{c.note}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🏢 Insurance Providers</h2>
            {providers.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.provider}</span>
                <span className="text-gray-400">{p.specialty}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Insurance Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}