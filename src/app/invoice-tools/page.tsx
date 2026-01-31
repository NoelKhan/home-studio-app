'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InvoiceToolsPage() {
  const platforms = [
    { platform: 'Wave', best: 'Free, full-featured' },
    { platform: 'FreshBooks', best: 'Easy invoicing' },
    { platform: 'QuickBooks', best: 'Full accounting' },
    { platform: 'HoneyBook', best: 'Photo-specific' }
  ];

  const elements = [
    { element: 'Clear itemization', purpose: 'Transparency' },
    { element: 'Payment terms', purpose: 'Expectations' },
    { element: 'Due date', purpose: 'Timeliness' },
    { element: 'Payment methods', purpose: 'Convenience' }
  ];

  const tips = [
    'Professional branding',
    'Clear line items',
    'Multiple payment options',
    'Auto-reminders',
    'Track expenses',
    'Save for taxes',
    'Quick turnaround',
    'Keep records'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💳 Invoice Tools</h1>
        <p className="text-gray-400 mb-8">Get paid efficiently</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔧 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{p.platform}</span>
                <span className="text-gray-400">{p.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📋 Invoice Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{e.element}</span>
                <span className="text-gray-400">{e.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Invoice Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}