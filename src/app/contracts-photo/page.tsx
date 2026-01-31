'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ContractsPhotoPage() {
  const sections = [
    { section: 'Services description', why: 'Define deliverables' },
    { section: 'Payment terms', why: 'Deposits, due dates' },
    { section: 'Cancellation policy', why: 'Protect your time' },
    { section: 'Copyright/usage', why: 'Image rights' }
  ];

  const clauses = [
    { clause: 'Limitation of liability', protect: 'Cap damages' },
    { clause: 'Force majeure', protect: 'Weather, emergencies' },
    { clause: 'Model release language', protect: 'Usage rights' },
    { clause: 'Editing style', protect: 'Expectations' }
  ];

  const tips = [
    'Always use contracts',
    'Get deposits upfront',
    'Have lawyer review',
    'Keep copies signed',
    'Digital signatures work',
    'Clear cancellation terms',
    'Specify deliverables',
    'Include timeline'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Contracts</h1>
        <p className="text-gray-400 mb-8">Protect your business</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Key Sections</h2>
            {sections.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.section}</span>
                <span className="text-gray-400">{s.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🛡️ Important Clauses</h2>
            {clauses.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{c.clause}</span>
                <span className="text-gray-400">{c.protect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Contract Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}