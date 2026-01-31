'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PropertyReleasesPage() {
  const needs = [
    { property: 'Private buildings', status: 'Usually required' },
    { property: 'Public buildings', status: 'Usually not needed' },
    { property: 'Trademarked items', status: 'Often required' },
    { property: 'Artwork in shots', status: 'Usually required' }
  ];

  const notable = [
    { location: 'Eiffel Tower (night)', issue: 'Copyrighted lighting' },
    { location: 'Rock and Roll Hall', issue: 'Trademarked' },
    { location: 'Private museums', issue: 'No commercial use' },
    { location: 'Sports venues', issue: 'Restricted' }
  ];

  const tips = [
    'Check venue policies',
    'Ask about commercial use',
    'Get releases in writing',
    'Photograph public areas',
    'Research trademarks',
    'Contact property owners',
    'Keep documentation',
    'When uncertain, blur'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏠 Property Releases</h1>
        <p className="text-gray-400 mb-8">Permission for locations</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 When Needed</h2>
            {needs.map((n, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{n.property}</span>
                <span className="text-gray-400">{n.status}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Notable Restrictions</h2>
            {notable.map((n, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{n.location}</span>
                <span className="text-gray-400 text-xs">{n.issue}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Property Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}