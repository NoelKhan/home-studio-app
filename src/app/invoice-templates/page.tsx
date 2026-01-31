'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InvoiceTemplatesPage() {
  const include = [
    { item: 'Business info', why: 'Identification' },
    { item: 'Client details', why: 'Records' },
    { item: 'Line items', why: 'Transparency' },
    { item: 'Payment terms', why: 'Clarity' }
  ];

  const tools = [
    { tool: 'Wave', cost: 'Free' },
    { tool: 'FreshBooks', cost: '$15/mo' },
    { tool: 'QuickBooks', cost: '$25/mo' },
    { tool: 'HoneyBook', cost: '$40/mo' }
  ];

  const tips = [
    'Invoice promptly',
    'Clear payment terms',
    'Accept multiple methods',
    'Follow up on late',
    'Track all payments',
    'Professional design',
    'Include due date',
    'Thank the client'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧾 Invoice Templates</h1>
        <p className="text-gray-400 mb-8">Get paid professionally</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Include</h2>
            {include.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{i.item}</span>
                <span className="text-gray-400">{i.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.tool}</span>
                <span className="text-gray-400">{t.cost}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Invoice Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}