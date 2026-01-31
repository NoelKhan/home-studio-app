'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrivacyLawPage() {
  const concepts = [
    { concept: 'Public figures', privacy: 'Reduced expectation' },
    { concept: 'Private citizens', privacy: 'Strong protection' },
    { concept: 'Public places', privacy: 'Limited expectation' },
    { concept: 'Private property', privacy: 'Full protection' }
  ];

  const torts = [
    { tort: 'Intrusion', definition: 'Invading seclusion' },
    { tort: 'False light', definition: 'Misleading portrayal' },
    { tort: 'Disclosure', definition: 'Private facts revealed' },
    { tort: 'Appropriation', definition: 'Using likeness' }
  ];

  const tips = [
    'Know local privacy laws',
    'Respect private spaces',
    'Don\'t misrepresent context',
    'Get releases for commercial use',
    'Be careful with children',
    'Consider emotional impact',
    'Understand consent limits',
    'Consult lawyer when needed'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔒 Privacy Law</h1>
        <p className="text-gray-400 mb-8">Respecting personal privacy</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Privacy Expectations</h2>
            {concepts.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{c.concept}</span>
                <span className="text-gray-400">{c.privacy}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚖️ Privacy Torts</h2>
            {torts.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.tort}</span>
                <span className="text-gray-400 text-xs">{t.definition}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Privacy Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}