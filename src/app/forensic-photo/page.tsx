'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ForensicPhotoPage() {
  const applications = [
    { app: 'Crime scenes', purpose: 'Evidence documentation' },
    { app: 'Evidence items', purpose: 'Detail, chain of custody' },
    { app: 'Injury documentation', purpose: 'Legal, medical' },
    { app: 'Accident scenes', purpose: 'Reconstruction' },
    { app: 'Surveillance', purpose: 'Identification' }
  ];

  const standards = [
    { standard: 'Scale reference', why: 'Size verification' },
    { standard: 'Overall-medium-close', why: 'Context progression' },
    { standard: 'No manipulation', why: 'Legal admissibility' },
    { standard: 'Chain of custody', why: 'Evidence integrity' },
    { standard: 'Original files', why: 'Court requirements' }
  ];

  const tips = [
    'Document everything',
    'Multiple angles',
    'Consistent technique',
    'Accurate colors',
    'Time stamps',
    'Detailed notes',
    'Secure storage',
    'Legal training'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 Forensic Photography</h1>
        <p className="text-gray-400 mb-8">Evidence documentation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Applications</h2>
            {applications.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{a.app}</span>
                <span className="text-gray-500">{a.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">⚖️ Standards</h2>
            {standards.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{s.standard}</span>
                <span className="text-gray-500">{s.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Forensic Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}