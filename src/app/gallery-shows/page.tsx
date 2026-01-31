'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GalleryShowsPage() {
  const types = [
    { type: 'Solo exhibition', level: 'Established artists' },
    { type: 'Group show', level: 'Build connections' },
    { type: 'Pop-up gallery', level: 'Temporary spaces' },
    { type: 'Online gallery', level: 'Digital presence' }
  ];

  const steps = [
    { step: 'Portfolio prep', task: 'Curate best work' },
    { step: 'Research galleries', task: 'Find right fit' },
    { step: 'Submit work', task: 'Follow guidelines' },
    { step: 'Opening night', task: 'Network, sell' }
  ];

  const tips = [
    'Cohesive body of work',
    'Artist statement ready',
    'Professional presentation',
    'Price appropriately',
    'Attend others\' openings',
    'Build relationships',
    'Document everything',
    'Follow up leads'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏛️ Gallery Shows</h1>
        <p className="text-gray-400 mb-8">Exhibit your work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎨 Exhibition Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{t.type}</span>
                <span className="text-gray-400">{t.level}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📋 Steps to Show</h2>
            {steps.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.step}</span>
                <span className="text-gray-400">{s.task}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Gallery Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}