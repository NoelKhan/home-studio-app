'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PermitsReleasesPage() {
  const permits = [
    { type: 'City/park permit', when: 'Public spaces' },
    { type: 'Commercial permit', when: 'Business photos' },
    { type: 'Event permit', when: 'Gatherings' },
    { type: 'Film permit', when: 'Video production' },
    { type: 'Private property', when: 'Non-public spaces' }
  ];

  const releases = [
    { release: 'Model release', protects: 'Image use rights' },
    { release: 'Property release', protects: 'Location use' },
    { release: 'Minor release', protects: 'Parent consent' },
    { release: 'Group release', protects: 'Multiple subjects' },
    { release: 'Location release', protects: 'Private property' }
  ];

  const tips = [
    'Research local requirements',
    'Apply early for permits',
    'Always get releases',
    'Keep copies organized',
    'Digital signatures valid',
    'Include usage scope',
    'Update for new uses',
    'Consult lawyer if unsure'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Permits & Releases</h1>
        <p className="text-gray-400 mb-8">Legal documentation for shoots</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Permits</h2>
            {permits.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{p.type}</span>
                <span className="text-gray-500">{p.when}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✍️ Releases</h2>
            {releases.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{r.release}</span>
                <span className="text-gray-500">{r.protects}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Legal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}