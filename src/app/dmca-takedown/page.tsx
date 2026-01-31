'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DMCATakedownPage() {
  const requirements = [
    { element: 'Identification', detail: 'Your copyrighted work' },
    { element: 'Infringing URL', detail: 'Where it appears' },
    { element: 'Contact Info', detail: 'Your details' },
    { element: 'Good Faith', detail: 'Statement of belief' },
    { element: 'Accuracy', detail: 'Statement under penalty' },
    { element: 'Signature', detail: 'Physical or electronic' }
  ];

  const process = [
    { step: 'Find infringement', timing: 'Immediately' },
    { step: 'Contact host', timing: 'Give 24-48hrs' },
    { step: 'Send DMCA', timing: 'If no response' },
    { step: 'Follow up', timing: '10-14 days' },
    { step: 'Legal action', timing: 'If needed' }
  ];

  const tips = [
    'Screenshot everything first',
    'Be specific in notice',
    'Use correct contact',
    'Keep copies of all notices',
    'Be patient with process',
    'Consider legal help',
    'Track all takedowns',
    'Prevention is better'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚖️ DMCA Takedown</h1>
        <p className="text-gray-400 mb-8">Remove stolen content</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Notice Requirements</h2>
            {requirements.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{r.element}</span>
                <span className="text-gray-400">{r.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📈 Process</h2>
            {process.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.step}</span>
                <span className="text-gray-400">{p.timing}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 DMCA Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}