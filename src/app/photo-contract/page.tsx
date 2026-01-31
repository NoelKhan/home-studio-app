'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoContractPage() {
  const elements = [
    { element: 'Parties', detail: 'Names, contact info' },
    { element: 'Date/Location', detail: 'When/where' },
    { element: 'Services', detail: 'What you provide' },
    { element: 'Deliverables', detail: 'What client gets' },
    { element: 'Payment Terms', detail: 'Amount, schedule' },
    { element: 'Cancellation', detail: 'Policy, refunds' },
    { element: 'Usage Rights', detail: 'Who uses images' }
  ];

  const clauses = [
    { clause: 'Image Rights', why: 'Protect your work' },
    { clause: 'Cancellation', why: 'Protect income' },
    { clause: 'Liability', why: 'Limit exposure' },
    { clause: 'Force Majeure', why: 'Unexpected events' },
    { clause: 'Model Release', why: 'Usage permission' }
  ];

  const tips = [
    'Always use contracts',
    'Get signatures before shoot',
    'Have lawyer review',
    'Be clear on deliverables',
    'Include timeline',
    'Specify payment terms',
    'Digital signatures OK',
    'Keep copies forever'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Photo Contract</h1>
        <p className="text-gray-400 mb-8">Protect your business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Essential Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.element}</span>
                <span className="text-gray-400">{e.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚖️ Key Clauses</h2>
            {clauses.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.clause}</span>
                <span className="text-gray-400">{c.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Contract Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}