'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrintLabsPage() {
  const labs = [
    { lab: 'Bay Photo', specialty: 'Pro quality, variety', turnaround: '2-5 days' },
    { lab: 'Miller\'s Lab', specialty: 'Wedding/portrait pros', turnaround: '2-4 days' },
    { lab: 'WHCC', specialty: 'Pro albums, wall art', turnaround: '2-5 days' },
    { lab: 'Nations Photo Lab', specialty: 'Value, quality', turnaround: '2-3 days' },
    { lab: 'Printique (Adorama)', specialty: 'Consumer-friendly', turnaround: '3-5 days' },
    { lab: 'MPIX', specialty: 'Consumer quality', turnaround: '2-4 days' }
  ];

  const considerations = [
    { factor: 'Color accuracy', why: 'ICC profiles, calibration' },
    { factor: 'Paper options', why: 'Variety of surfaces' },
    { factor: 'Turnaround', why: 'Rush options available?' },
    { factor: 'Shipping', why: 'Packaging quality' },
    { factor: 'Customer service', why: 'Reprints if issues' },
    { factor: 'Pro vs consumer', why: 'Different quality tiers' }
  ];

  const tips = [
    'Use lab ICC profiles',
    'Order sample pack first',
    'Compare same image',
    'Pro labs = consistency',
    'Build relationship with lab',
    'Communicate color intent',
    'Check proof before production',
    'Factor shipping cost'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏭 Print Labs</h1>
        <p className="text-gray-400 mb-8">Professional printing services</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🏢 Popular Labs</h2>
            {labs.map((l, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-cyan-400">{l.lab}</div>
                <div className="text-gray-500">{l.specialty} • {l.turnaround}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">⚖️ Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{c.factor}</span>
                <span className="text-gray-500">{c.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lab Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}