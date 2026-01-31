'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LicensingGuidePage() {
  const licenseTypes = [
    { type: 'Rights Managed', desc: 'Specific use, time, territory', pricing: 'Per use factors' },
    { type: 'Royalty Free', desc: 'One-time fee, multiple uses', pricing: 'Resolution based' },
    { type: 'Editorial', desc: 'News, education only', pricing: 'Lower rates' },
    { type: 'Commercial', desc: 'Advertising, products', pricing: 'Higher rates' },
    { type: 'Exclusive', desc: 'Only buyer can use', pricing: 'Premium pricing' }
  ];

  const usageFactors = [
    { factor: 'Media Type', examples: 'Print, web, broadcast' },
    { factor: 'Duration', examples: '1 year, 5 years, perpetual' },
    { factor: 'Territory', examples: 'Local, national, worldwide' },
    { factor: 'Exclusivity', examples: 'Non-exclusive, exclusive' },
    { factor: 'Circulation', examples: 'Print run, impressions' }
  ];

  const tips = [
    'Always get licensing terms in writing',
    'Be specific about permitted uses',
    'Charge more for exclusive rights',
    'Track where images are used',
    'Understand stock agency terms',
    'Negotiate for high-value uses'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Licensing Guide</h1>
        <p className="text-gray-400 mb-8">Monetize your images properly</p>

        <h2 className="text-2xl font-bold mb-4">📄 License Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {licenseTypes.map((l, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{l.type}</h3>
              <p className="text-sm text-gray-400">{l.desc}</p>
              <p className="text-xs text-green-400 mt-1">{l.pricing}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📊 Usage Factors</h2>
            {usageFactors.map((u, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{u.factor}</span>
                <p className="text-sm text-gray-400">{u.examples}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Licensing Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}