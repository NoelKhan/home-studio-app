'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotographyBusinessPage() {
  const types = [
    { type: 'Sole proprietor', pros: 'Simple, low cost' },
    { type: 'LLC', pros: 'Liability protection' },
    { type: 'S-Corp', pros: 'Tax benefits' },
    { type: 'Partnership', pros: 'Shared resources' }
  ];

  const essentials = [
    { item: 'Business license', cost: '$50-500' },
    { item: 'Insurance', cost: '$300-1000/yr' },
    { item: 'Contracts', cost: '$200-500' },
    { item: 'Accounting software', cost: '$15-50/mo' }
  ];

  const tips = [
    'Start with LLC protection',
    'Separate business accounts',
    'Track all expenses',
    'Get insurance early',
    'Use contracts always',
    'Build emergency fund',
    'Network constantly',
    'Specialize to stand out'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💼 Photography Business</h1>
        <p className="text-gray-400 mb-8">Start your business right</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🏢 Business Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-400">{t.pros}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📋 Essentials</h2>
            {essentials.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{e.item}</span>
                <span className="text-gray-400">{e.cost}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Business Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}