'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LegalPhotographyPage() {
  const topics = [
    { topic: 'Copyright', concern: 'Who owns images' },
    { topic: 'Model releases', concern: 'Permission to use' },
    { topic: 'Property releases', concern: 'Private locations' },
    { topic: 'Right of publicity', concern: 'Commercial use' }
  ];

  const common = [
    { issue: 'Using without permission', risk: 'Copyright infringement' },
    { issue: 'Selling without release', risk: 'Right of publicity' },
    { issue: 'Shooting private property', risk: 'Trespassing' },
    { issue: 'Publishing minors', risk: 'Consent issues' }
  ];

  const tips = [
    'Always get written releases',
    'Keep records organized',
    'Consult a lawyer when needed',
    'Know local laws',
    'Understand fair use limits',
    'Register copyrights',
    'Use proper contracts',
    'When in doubt, ask permission'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚖️ Legal Photography</h1>
        <p className="text-gray-400 mb-8">Know your rights</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📋 Key Topics</h2>
            {topics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.topic}</span>
                <span className="text-gray-400">{t.concern}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚠️ Common Issues</h2>
            {common.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.issue}</span>
                <span className="text-gray-400 text-xs">{c.risk}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Legal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}