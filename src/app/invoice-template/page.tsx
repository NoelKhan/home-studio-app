'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InvoiceTemplatePage() {
  const essentialElements = [
    { element: 'Your Business Info', desc: 'Name, address, contact, logo' },
    { element: 'Client Info', desc: 'Name, address, contact' },
    { element: 'Invoice Number', desc: 'Unique sequential ID' },
    { element: 'Date & Due Date', desc: 'Issue and payment deadline' },
    { element: 'Line Items', desc: 'Services, quantities, rates' },
    { element: 'Total Amount', desc: 'Subtotal, tax, total due' },
    { element: 'Payment Terms', desc: 'Methods, late fees' }
  ];

  const tools = [
    { tool: 'Wave', cost: 'Free' },
    { tool: 'HoneyBook', cost: '$39/mo' },
    { tool: 'QuickBooks', cost: '$30/mo' },
    { tool: 'Canva', cost: 'Free templates' }
  ];

  const tips = [
    'Send invoices promptly after delivery',
    'Use clear, professional language',
    'Include payment instructions',
    'Set reasonable payment terms (Net 15-30)',
    'Follow up on overdue invoices',
    'Keep copies for tax records'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧾 Invoice Templates</h1>
        <p className="text-gray-400 mb-8">Professional billing for your photography business</p>

        <h2 className="text-2xl font-bold mb-4">📋 Essential Elements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {essentialElements.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{e.element}</h3>
              <p className="text-sm text-gray-400">{e.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🛠️ Invoice Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tool}</span>
                <span className="text-green-400">{t.cost}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Invoicing Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}