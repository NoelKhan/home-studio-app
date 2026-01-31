'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SecondShooterPage() {
  const when = [
    { situation: 'Large weddings', why: 'Coverage needs' },
    { situation: 'Multiple locations', why: 'Simultaneous shots' },
    { situation: 'Learning opportunity', why: 'Build experience' },
    { situation: 'Backup security', why: 'Redundancy' }
  ];

  const expectations = [
    { aspect: 'Equipment', provide: 'Own gear typically' },
    { aspect: 'Editing', provide: 'Usually lead edits' },
    { aspect: 'Payment', provide: 'Hourly or flat fee' },
    { aspect: 'Images', provide: 'Lead owns all' }
  ];

  const tips = [
    'Clear communication',
    'Shot list sharing',
    'Define responsibilities',
    'Written agreement',
    'Coordinate settings',
    'Stay out of main shots',
    'Support lead\'s vision',
    'Professional conduct'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Second Shooter</h1>
        <p className="text-gray-400 mb-8">Working with assistants</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🤔 When to Hire</h2>
            {when.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{w.situation}</span>
                <span className="text-gray-400">{w.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📋 Expectations</h2>
            {expectations.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{e.aspect}</span>
                <span className="text-gray-400">{e.provide}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Second Shooter Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}