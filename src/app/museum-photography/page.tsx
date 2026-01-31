'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MuseumPhotographyPage() {
  const museums = [
    { museum: 'MoMA', location: 'New York' },
    { museum: 'Getty Museum', location: 'Los Angeles' },
    { museum: 'V&A', location: 'London' },
    { museum: 'Centre Pompidou', location: 'Paris' },
    { museum: 'SF MOMA', location: 'San Francisco' }
  ];

  const collections = [
    { collection: 'Prints', focus: 'Archival quality' },
    { collection: 'Contact sheets', focus: 'Process insight' },
    { collection: 'Equipment', focus: 'Historical cameras' },
    { collection: 'Archives', focus: 'Complete bodies of work' },
    { collection: 'Ephemera', focus: 'Context materials' }
  ];

  const tips = [
    'Visit photo exhibitions',
    'Study presentation',
    'Learn from curation',
    'Observe print quality',
    'Read wall text',
    'Attend openings',
    'Support institutions',
    'Consider donating work'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏛️ Museum Photography</h1>
        <p className="text-gray-400 mb-8">Photography in institutions</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🏛️ Major Museums</h2>
            {museums.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{m.museum}</span>
                <span className="text-gray-500">{m.location}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📦 Collections</h2>
            {collections.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{c.collection}</span>
                <span className="text-gray-500">{c.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Museum Learning</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}