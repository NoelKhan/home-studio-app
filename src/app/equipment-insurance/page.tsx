'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EquipmentInsurancePage() {
  const coverage = [
    { type: 'All-risk', covers: 'Damage, theft, loss' },
    { type: 'Named perils', covers: 'Specific listed events' },
    { type: 'Replacement value', covers: 'Full replacement cost' },
    { type: 'Actual cash value', covers: 'Depreciated value' },
    { type: 'Rental coverage', covers: 'Rented gear protection' }
  ];

  const protect = [
    { item: 'Camera bodies', value: 'Core investment' },
    { item: 'Lenses', value: 'Often most expensive' },
    { item: 'Lighting', value: 'Strobes, modifiers' },
    { item: 'Computers', value: 'Editing stations' },
    { item: 'Accessories', value: 'Everything else' }
  ];

  const tips = [
    'Inventory all gear',
    'Keep receipts/serial numbers',
    'Photos of equipment',
    'Update list regularly',
    'Include accessories',
    'Rental coverage essential',
    'Check worldwide coverage',
    'Compare deductibles'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Equipment Insurance</h1>
        <p className="text-gray-400 mb-8">Protecting your gear investment</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🛡️ Coverage Types</h2>
            {coverage.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.type}</span>
                <span className="text-gray-500">{c.covers}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📋 Items to Insure</h2>
            {protect.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{p.item}</span>
                <span className="text-gray-500">{p.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Equipment Insurance Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}