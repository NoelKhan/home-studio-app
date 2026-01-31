'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotographyEthicsPage() {
  const principles = [
    { principle: 'Respect subjects', meaning: 'Dignity above shots' },
    { principle: 'Honesty', meaning: 'Don\'t mislead' },
    { principle: 'Consent', meaning: 'Ask when appropriate' },
    { principle: 'Context', meaning: 'Don\'t misrepresent' }
  ];

  const dilemmas = [
    { situation: 'Tragedy scenes', consideration: 'Compassion first' },
    { situation: 'Vulnerable people', consideration: 'Protect dignity' },
    { situation: 'Private moments', consideration: 'Is it needed?' },
    { situation: 'Manipulation', consideration: 'Truth in images' }
  ];

  const tips = [
    'Ask before photographing',
    'Don\'t exploit suffering',
    'Consider impact on subjects',
    'Be honest about intent',
    'Disclose editing',
    'Respect cultural norms',
    'Protect identities when needed',
    'Think before publishing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤝 Photography Ethics</h1>
        <p className="text-gray-400 mb-8">Shoot responsibly</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">💎 Core Principles</h2>
            {principles.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.principle}</span>
                <span className="text-gray-400">{p.meaning}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🤔 Ethical Dilemmas</h2>
            {dilemmas.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{d.situation}</span>
                <span className="text-gray-400">{d.consideration}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Ethics Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}