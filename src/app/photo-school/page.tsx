'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoSchoolPage() {
  const types = [
    { type: 'Art school', focus: 'Fine art approach' },
    { type: 'Trade school', focus: 'Commercial skills' },
    { type: 'Community college', focus: 'Affordable basics' },
    { type: 'University', focus: 'Full degree' }
  ];

  const factors = [
    { factor: 'Curriculum', consider: 'Match your goals' },
    { factor: 'Faculty', consider: 'Working professionals?' },
    { factor: 'Equipment access', consider: 'Studios, gear' },
    { factor: 'Cost', consider: 'ROI analysis' }
  ];

  const tips = [
    'Visit campus first',
    'Talk to students',
    'Review portfolio requirements',
    'Consider location',
    'Check job placement rates',
    'Evaluate equipment access',
    'Research faculty work',
    'Balance cost vs value'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏫 Photo Schools</h1>
        <p className="text-gray-400 mb-8">Formal education options</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🏛️ School Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-400">{t.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">⚖️ Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{f.factor}</span>
                <span className="text-gray-400">{f.consider}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 School Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}