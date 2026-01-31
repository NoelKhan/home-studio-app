'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotographyIncomePage() {
  const streams = [
    { stream: 'Client work', potential: 'Primary income' },
    { stream: 'Stock photography', potential: 'Passive income' },
    { stream: 'Print sales', potential: 'Art market' },
    { stream: 'Teaching/workshops', potential: 'Side income' },
    { stream: 'Affiliate/sponsorships', potential: 'Content creators' }
  ];

  const pricing = [
    { factor: 'Experience level', impact: 'Base rate' },
    { factor: 'Market location', impact: 'Cost of living' },
    { factor: 'Specialization', impact: 'Premium pricing' },
    { factor: 'Usage rights', impact: 'Licensing fees' },
    { factor: 'Client type', impact: 'Budget capacity' }
  ];

  const tips = [
    'Diversify income sources',
    'Know your costs',
    'Price for profit',
    'Track everything',
    'Save for taxes',
    'Build emergency fund',
    'Value your work',
    'Negotiate confidently'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💵 Photography Income</h1>
        <p className="text-gray-400 mb-8">Making money from photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">💰 Income Streams</h2>
            {streams.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.stream}</span>
                <span className="text-gray-500">{s.potential}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📊 Pricing Factors</h2>
            {pricing.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{p.factor}</span>
                <span className="text-gray-500">{p.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-lime-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Income Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}