'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CardReadersPage() {
  const types = [
    { type: 'USB-C 10Gbps', speed: 'Fast' },
    { type: 'USB-C 20Gbps', speed: 'Very fast' },
    { type: 'Thunderbolt 4', speed: 'Maximum' },
    { type: 'USB-A 3.0', speed: 'Adequate' }
  ];

  const readers = [
    { reader: 'ProGrade Dual CFexpress', slots: 'CFx B + SD' },
    { reader: 'SanDisk Extreme Pro', slots: 'SD UHS-II' },
    { reader: 'Sony MRW-S3', slots: 'CFx A + SD' },
    { reader: 'OWC Atlas', slots: 'CFx B dual' }
  ];

  const tips = [
    'Match reader to card speed',
    'UHS-II needs UHS-II reader',
    'CFexpress needs CFx reader',
    'USB-C faster than USB-A',
    'Thunderbolt for max speed',
    'Built-in slots often slower',
    'Dedicated reader preferred',
    'Check cable quality too'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔌 Card Readers</h1>
        <p className="text-gray-400 mb-8">Fast file transfers</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">⚡ Connection Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.type}</span>
                <span className="text-gray-400">{t.speed}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📱 Top Readers</h2>
            {readers.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{r.reader}</span>
                <span className="text-gray-400">{r.slots}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Reader Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}