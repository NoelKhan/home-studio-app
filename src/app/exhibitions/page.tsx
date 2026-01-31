'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExhibitionsPage() {
  const types = [
    { type: 'Solo show', benefit: 'Full spotlight' },
    { type: 'Group show', benefit: 'Shared costs' },
    { type: 'Pop-up', benefit: 'Temporary, trendy' },
    { type: 'Online/virtual', benefit: 'Global reach' }
  ];

  const prep = [
    { task: 'Curation', timeline: '3-6 months before' },
    { task: 'Printing', timeline: '2 months before' },
    { task: 'Framing', timeline: '1 month before' },
    { task: 'Promotion', timeline: '6 weeks before' }
  ];

  const tips = [
    'Cohesive body of work',
    'Quality printing essential',
    'Proper framing matters',
    'Lighting is critical',
    'Artist statement prepared',
    'Price list available',
    'Promote extensively',
    'Opening event crucial'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Exhibitions</h1>
        <p className="text-gray-400 mb-8">Show your work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎨 Exhibition Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.type}</span>
                <span className="text-gray-400">{t.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📅 Preparation</h2>
            {prep.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{p.task}</span>
                <span className="text-gray-400">{p.timeline}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Exhibition Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}