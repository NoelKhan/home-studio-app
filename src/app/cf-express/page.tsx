'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CFexpressPage() {
  const types = [
    { type: 'Type A', size: 'Smaller', use: 'Sony cameras' },
    { type: 'Type B', size: 'Larger', use: 'Canon/Nikon/Panasonic' }
  ];

  const speeds = [
    { card: 'ProGrade Gold', write: '1400 MB/s' },
    { card: 'SanDisk Extreme Pro', write: '1400 MB/s' },
    { card: 'Sony Tough', write: '700 MB/s (Type A)' },
    { card: 'Lexar Professional', write: '1500 MB/s' }
  ];

  const benefits = [
    'Unlimited 8K recording',
    'High-speed burst shooting',
    'Fast buffer clearing',
    'Pro-grade reliability',
    'PCIe interface speed',
    'Future-proof investment',
    'Dual card slots often',
    'RAW video capable'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ CFexpress Cards</h1>
        <p className="text-gray-400 mb-8">Pro-level speed</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📐 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.type}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
            <h2 className="text-xl font-bold my-4 text-violet-400">⚡ Speeds</h2>
            {speeds.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.card}</span>
                <span className="text-gray-400">{s.write}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-purple-900/50 to-violet-900/50 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4">✨ Benefits</h2>
            <div className="space-y-2">
              {benefits.map((b, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{b}</div>)}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}