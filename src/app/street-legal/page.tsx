'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StreetLegalPage() {
  const rights = [
    { right: 'Public spaces', status: 'Generally allowed' },
    { right: 'People in public', status: 'Editorial use OK' },
    { right: 'Private property', status: 'Need permission' },
    { right: 'Buildings exterior', status: 'Usually allowed' }
  ];

  const limits = [
    { situation: 'Expectation of privacy', law: 'Cannot photograph' },
    { situation: 'Harassment', law: 'Illegal everywhere' },
    { situation: 'Secure areas', law: 'Usually restricted' },
    { situation: 'Children specifically', law: 'Use caution' }
  ];

  const tips = [
    'Know your local laws',
    'Be respectful always',
    'Carry ID',
    'Know your rights',
    'Don\'t argue with police',
    'Don\'t delete on demand',
    'Carry legal info card',
    'Document any incident'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚶 Street Legal</h1>
        <p className="text-gray-400 mb-8">Your rights on the street</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✅ Your Rights</h2>
            {rights.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{r.right}</span>
                <span className="text-gray-400">{r.status}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">⚠️ Limitations</h2>
            {limits.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{l.situation}</span>
                <span className="text-gray-400 text-xs">{l.law}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Street Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}