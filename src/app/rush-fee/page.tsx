'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RushFeePage() {
  const structure = [
    { urgency: 'Same Day', premium: '100-200%' },
    { urgency: '24 Hours', premium: '75-100%' },
    { urgency: '48 Hours', premium: '50-75%' },
    { urgency: '1 Week', premium: '25-50%' },
    { urgency: 'Standard Rush', premium: '25% minimum' }
  ];

  const considerations = [
    { factor: 'Other Commitments', question: 'What will you delay?' },
    { factor: 'Quality Impact', question: 'Can you still deliver well?' },
    { factor: 'Stress Level', question: 'Is it worth it?' },
    { factor: 'Client Relationship', question: 'VIP or repeat client?' }
  ];

  const tips = [
    'Always charge for rush work',
    'Include rush policy in contracts',
    'Get approval before starting',
    'Document the rushed timeline',
    'Don\'t sacrifice quality',
    'Set realistic rush expectations',
    'Protect your regular workflow',
    'Know when to say no'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ Rush Fee</h1>
        <p className="text-gray-400 mb-8">Price expedited delivery fairly</p>

        <h2 className="text-2xl font-bold mb-4">💰 Rush Fee Structure</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {structure.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{s.urgency}</h3>
              <p className="text-sm text-green-400">+{s.premium} premium</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🤔 Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-yellow-400 font-semibold">{c.factor}</span>
                <p className="text-xs text-gray-400">{c.question}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Rush Fee Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}