'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ModelContractPage() {
  const essentials = [
    { section: 'Model Info', content: 'Full name, contact, age' },
    { section: 'Photographer Info', content: 'Business name, contact' },
    { section: 'Shoot Details', content: 'Date, location, concept' },
    { section: 'Compensation', content: 'TFP, paid, exchange' },
    { section: 'Usage Rights', content: 'Where images can be used' },
    { section: 'Term', content: 'Duration of release' }
  ];

  const types = [
    { type: 'TFP/TFCD', desc: 'Trade for prints/digital' },
    { type: 'Paid', desc: 'Model compensated' },
    { type: 'Commercial', desc: 'For advertising use' },
    { type: 'Editorial', desc: 'Magazine, blog use' }
  ];

  const tips = [
    'Get signed BEFORE shooting',
    'Include all planned uses',
    'Be specific about rights',
    'Keep copies for your records',
    'Minor requires parent signature',
    'Consider model agency contracts',
    'Document any restrictions',
    'Have lawyer review template'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📋 Model Contract</h1>
        <p className="text-gray-400 mb-8">Essential model release elements</p>

        <h2 className="text-2xl font-bold mb-4">📄 Contract Essentials</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {essentials.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-pink-400">{e.section}</h3>
              <p className="text-sm text-gray-400">{e.content}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎭 Contract Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-pink-400 font-semibold">{t.type}</span>
                <p className="text-xs text-gray-400">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Model Contract Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}