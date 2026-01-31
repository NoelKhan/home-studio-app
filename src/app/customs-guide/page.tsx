'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CustomsGuidePage() {
  const docs = [
    { doc: 'Gear inventory', purpose: 'Prove ownership' },
    { doc: 'Purchase receipts', purpose: 'Value proof' },
    { doc: 'ATA Carnet', purpose: 'Temporary import' },
    { doc: 'Serial numbers', purpose: 'Identification' }
  ];

  const rules = [
    { rule: 'Declare if required', threshold: 'Check country limit' },
    { rule: 'Keep receipts handy', threshold: 'For both ways' },
    { rule: 'Professional gear', threshold: 'May need permit' },
    { rule: 'Used gear preferred', threshold: 'Less scrutiny' }
  ];

  const tips = [
    'Register gear before leaving',
    'US: CBP Form 4457',
    'Carnet for pro trips',
    'Research destination rules',
    'Drone restrictions vary',
    'Film may need inspection',
    'Don\'t remove tags on new gear',
    'Separate personal and work'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛃 Customs Guide</h1>
        <p className="text-gray-400 mb-8">International travel with gear</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📄 Documentation</h2>
            {docs.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{d.doc}</span>
                <span className="text-gray-400">{d.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📋 Rules</h2>
            {rules.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{r.rule}</span>
                <span className="text-gray-400">{r.threshold}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Customs Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}