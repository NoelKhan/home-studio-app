'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FreelanceGuidePage() {
  const essentials = [
    { essential: 'Business registration', why: 'Legal protection' },
    { essential: 'Insurance', why: 'Liability, gear' },
    { essential: 'Contracts', why: 'Clear terms' },
    { essential: 'Invoicing system', why: 'Get paid' },
    { essential: 'Portfolio site', why: 'Attract clients' }
  ];

  const finding = [
    { method: 'Referrals', effectiveness: 'Highest conversion' },
    { method: 'Social media', effectiveness: 'Brand building' },
    { method: 'Local networking', effectiveness: 'Relationship based' },
    { method: 'Online platforms', effectiveness: 'Volume, lower rates' },
    { method: 'Cold outreach', effectiveness: 'Targeted approach' }
  ];

  const tips = [
    'Treat it as business',
    'Save for taxes (30%)',
    'Build emergency fund',
    'Diversify clients',
    'Never work without contract',
    'Price for profit',
    'Track all expenses',
    'Work-life boundaries'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💼 Freelance Guide</h1>
        <p className="text-gray-400 mb-8">Independent photography business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📋 Essentials</h2>
            {essentials.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{e.essential}</span>
                <span className="text-gray-500">{e.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🔍 Finding Work</h2>
            {finding.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{f.method}</span>
                <span className="text-gray-500">{f.effectiveness}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Freelance Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}