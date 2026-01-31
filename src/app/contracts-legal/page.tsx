'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ContractsLegalPage() {
  const clauses = [
    { clause: 'Payment terms', protects: 'Revenue assurance' },
    { clause: 'Usage rights', protects: 'Image control' },
    { clause: 'Cancellation', protects: 'Lost income' },
    { clause: 'Liability limits', protects: 'Risk management' },
    { clause: 'Model release', protects: 'Usage rights' }
  ];

  const documents = [
    { doc: 'Service contract', when: 'All paid work' },
    { doc: 'Model release', when: 'People in photos' },
    { doc: 'Property release', when: 'Private locations' },
    { doc: 'Invoice', when: 'All transactions' },
    { doc: 'NDA', when: 'Sensitive work' }
  ];

  const tips = [
    'Always use contracts',
    'Get deposits upfront',
    'Define deliverables clearly',
    'Specify usage rights',
    'Include cancellation terms',
    'Consult a lawyer',
    'Update regularly',
    'Keep signed copies'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Contracts & Legal</h1>
        <p className="text-gray-400 mb-8">Protect your business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Key Clauses</h2>
            {clauses.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.clause}</span>
                <span className="text-gray-500">{c.protects}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📄 Documents</h2>
            {documents.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{d.doc}</span>
                <span className="text-gray-500">{d.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Legal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}