'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoInsurancePage() {
  const types = [
    { type: 'Equipment insurance', covers: 'Gear damage/theft' },
    { type: 'General liability', covers: 'Third-party injury/damage' },
    { type: 'Professional liability', covers: 'Errors & omissions' },
    { type: 'Business property', covers: 'Studio contents' },
    { type: 'Workers comp', covers: 'Employee injuries' }
  ];

  const providers = [
    { provider: 'Hill & Usher', focus: 'Photo specific' },
    { provider: 'TCP', focus: 'Equipment coverage' },
    { provider: 'Package Choice', focus: 'Freelancers' },
    { provider: 'Hiscox', focus: 'Small business' },
    { provider: 'Hartford', focus: 'Full coverage' }
  ];

  const tips = [
    'Don\'t skip insurance',
    'Review coverage limits',
    'Document all gear',
    'Update regularly',
    'Check rental coverage',
    'International travel coverage',
    'Understand deductibles',
    'Bundle for savings'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛡️ Photo Insurance</h1>
        <p className="text-gray-400 mb-8">Protecting your photography business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📋 Coverage Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.type}</span>
                <span className="text-gray-500">{t.covers}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🏢 Providers</h2>
            {providers.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{p.provider}</span>
                <span className="text-gray-500">{p.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Insurance Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}