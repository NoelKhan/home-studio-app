'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotojournalismPage() {
  const principles = [
    { principle: 'Truth', desc: 'Accurate representation' },
    { principle: 'Independence', desc: 'Unbiased perspective' },
    { principle: 'Fairness', desc: 'Complete picture' },
    { principle: 'Accountability', desc: 'Stand behind your work' },
    { principle: 'Minimizing harm', desc: 'Consider subjects\' wellbeing' }
  ];

  const gear = [
    { item: 'Fast zoom lenses', why: '24-70, 70-200 versatility' },
    { item: 'Two bodies', why: 'Backup, different setups' },
    { item: 'High ISO capability', why: 'Low light situations' },
    { item: 'Fast AF', why: 'Action, unpredictable' },
    { item: 'Memory cards', why: 'Never run out' }
  ];

  const tips = [
    'Be where news happens',
    'Anticipate moments',
    'Capture context',
    'Never manipulate images',
    'Caption accurately',
    'File quickly if needed',
    'Build source relationships',
    'Know your rights'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Photojournalism</h1>
        <p className="text-gray-400 mb-8">Visual storytelling for news</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Core Principles</h2>
            {principles.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-red-400">{p.principle}</div>
                <div className="text-gray-500">{p.desc}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📷 Essential Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{g.item}</span>
                <span className="text-gray-500">{g.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 PJ Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}