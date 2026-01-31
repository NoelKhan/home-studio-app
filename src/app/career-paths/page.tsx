'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CareerPathsPage() {
  const paths = [
    { path: 'Wedding photographer', income: '$30k-150k+' },
    { path: 'Commercial photographer', income: '$50k-200k+' },
    { path: 'Photojournalist', income: '$30k-80k' },
    { path: 'Product photographer', income: '$40k-100k' },
    { path: 'Photo editor', income: '$40k-80k' }
  ];

  const growth = [
    { stage: 'Assistant', years: '1-3 years' },
    { stage: 'Second shooter', years: '2-4 years' },
    { stage: 'Specialist', years: '3-5 years' },
    { stage: 'Established pro', years: '5-10 years' },
    { stage: 'Industry leader', years: '10+ years' }
  ];

  const tips = [
    'Multiple income streams',
    'Specialize strategically',
    'Build reputation slowly',
    'Network constantly',
    'Business skills essential',
    'Adapt to changes',
    'Balance art + commerce',
    'Long-term thinking'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛤️ Career Paths</h1>
        <p className="text-gray-400 mb-8">Photography career options</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">💼 Paths</h2>
            {paths.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{p.path}</span>
                <span className="text-gray-500">{p.income}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📈 Growth</h2>
            {growth.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{g.stage}</span>
                <span className="text-gray-500">{g.years}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Career Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}