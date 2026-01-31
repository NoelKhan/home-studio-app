'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ContractsInvoicingPage() {
  const contractElements = [
    { element: 'Parties', covers: 'Names, contact info' },
    { element: 'Services', covers: 'What\'s included, deliverables' },
    { element: 'Payment', covers: 'Amount, schedule, methods' },
    { element: 'Timeline', covers: 'Shoot date, delivery date' },
    { element: 'Rights', covers: 'Usage, licensing, copyright' },
    { element: 'Cancellation', covers: 'Refund policy, rescheduling' },
    { element: 'Liability', covers: 'Limits, force majeure' }
  ];

  const invoicing = [
    { item: 'Invoice numbering', tip: 'Sequential, trackable' },
    { item: 'Payment terms', tip: 'Net 15, 30, or due on receipt' },
    { item: 'Late fees', tip: '1.5-2% monthly standard' },
    { item: 'Accepted methods', tip: 'Card, transfer, check' },
    { item: 'Itemization', tip: 'Break down services clearly' }
  ];

  const tips = [
    'Always use contracts',
    'Get lawyer review',
    'Deposit = commitment',
    'Keep signed copies',
    'Invoice promptly',
    'Follow up on late payments',
    'Online signing = efficient',
    'Update contracts yearly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Contracts & Invoicing</h1>
        <p className="text-gray-400 mb-8">Protect your business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📄 Contract Elements</h2>
            {contractElements.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{c.element}</span>
                <span className="text-gray-500">{c.covers}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🧾 Invoicing Best Practices</h2>
            {invoicing.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{i.item}</span>
                <span className="text-gray-500">{i.tip}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Business Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}