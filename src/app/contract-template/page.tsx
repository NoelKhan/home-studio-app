'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ContractTemplatePage() {
  const sections = [
    { section: 'Parties', content: 'Names, contact info' },
    { section: 'Services', content: 'What you\'ll deliver' },
    { section: 'Timeline', content: 'Dates, deadlines' },
    { section: 'Payment', content: 'Amount, schedule, method' },
    { section: 'Cancellation', content: 'Policy, refunds' },
    { section: 'Image Rights', content: 'Usage, licensing' },
    { section: 'Liability', content: 'Limits, indemnification' }
  ];

  const clauses = [
    { clause: 'Force Majeure', purpose: 'Uncontrollable events' },
    { clause: 'Rescheduling', purpose: 'Change procedures' },
    { clause: 'Portfolio Use', purpose: 'Your usage rights' },
    { clause: 'Dispute Resolution', purpose: 'How to resolve issues' }
  ];

  const tips = [
    'Have lawyer review template',
    'Get signed before shoot',
    'Keep copies of all contracts',
    'Digital signatures are valid',
    'Update annually',
    'Customize per project type',
    'Include all agreed terms',
    'Both parties should have copies'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📄 Contract Template</h1>
        <p className="text-gray-400 mb-8">Essential photography contract elements</p>

        <h2 className="text-2xl font-bold mb-4">📋 Contract Sections</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {sections.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{s.section}</h3>
              <p className="text-sm text-gray-400">{s.content}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚖️ Key Clauses</h2>
            {clauses.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.clause}</span>
                <span className="text-gray-400">{c.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Contract Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}