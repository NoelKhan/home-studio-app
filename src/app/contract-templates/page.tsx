'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ContractTemplatesPage() {
  const clauses = [
    { clause: 'Scope of work', protects: 'Clear deliverables' },
    { clause: 'Payment terms', protects: 'Cash flow' },
    { clause: 'Copyright/usage', protects: 'Image rights' },
    { clause: 'Cancellation', protects: 'Lost income' },
    { clause: 'Liability', protects: 'Legal exposure' }
  ];

  const types = [
    { type: 'Portrait session', use: 'Individual/family' },
    { type: 'Wedding', use: 'Event coverage' },
    { type: 'Commercial', use: 'Business clients' },
    { type: 'Second shooter', use: 'Subcontractor' },
    { type: 'TFP/Collab', use: 'Trade shoots' }
  ];

  const tips = [
    'Always use contracts',
    'Lawyer review recommended',
    'Specify deliverables',
    'Clear payment terms',
    'Cancellation policy',
    'Usage rights explicit',
    'Force majeure clause',
    'Digital signatures ok'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Contract Templates</h1>
        <p className="text-gray-400 mb-8">Legal protection essentials</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚖️ Key Clauses</h2>
            {clauses.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.clause}</span>
                <span className="text-gray-500">{c.protects}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📋 Contract Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.type}</span>
                <span className="text-gray-500">{t.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Contract Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}