'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TravelPhotoInsurancePage() {
  const coverage = [
    { type: 'Theft abroad', important: 'Very common risk' },
    { type: 'Accidental damage', important: 'Drops, water' },
    { type: 'Lost luggage', important: 'Airlines lose bags' },
    { type: 'Rental car inclusion', important: 'Check policy' }
  ];

  const tips = [
    { tip: 'Get worldwide coverage', why: 'Many policies domestic only' },
    { tip: 'Check adventure exclusions', why: 'Extreme sports limits' },
    { tip: 'Document before leaving', why: 'Proof of ownership' },
    { tip: 'Know claim process', why: 'Police reports abroad' }
  ];

  const advice = [
    'Carry copy of policy',
    'Know emergency contacts',
    'Keep gear in carry-on',
    'Use hotel safes',
    'Split valuable gear',
    'Check credit card coverage',
    'Get police reports',
    'Document all damage'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✈️ Travel Photo Insurance</h1>
        <p className="text-gray-400 mb-8">Protect gear abroad</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🌍 Coverage Needs</h2>
            {coverage.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.type}</span>
                <span className="text-gray-400">{c.important}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">⚠️ Before You Go</h2>
            {tips.map((t, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-indigo-400">{t.tip}</span>
                <span className="text-gray-500 text-xs block">{t.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Travel Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {advice.map((a, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{a}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}