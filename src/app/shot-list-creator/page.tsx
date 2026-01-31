'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShotListCreatorPage() {
  const sections = [
    { section: 'Must-haves', purpose: 'Essential shots' },
    { section: 'Nice-to-haves', purpose: 'If time allows' },
    { section: 'Detail shots', purpose: 'Story elements' },
    { section: 'Creative', purpose: 'Artistic vision' }
  ];

  const byEvent = [
    { event: 'Wedding', typical: '100-200 shot ideas' },
    { event: 'Portrait', typical: '15-30 poses' },
    { event: 'Product', typical: 'Per item list' },
    { event: 'Corporate', typical: 'Deliverable-based' }
  ];

  const tips = [
    'Client input essential',
    'Prioritize the list',
    'Build in flexibility',
    'Time each section',
    'Share with assistant',
    'Include references',
    'Digital checklist app',
    'Review after shoot'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Shot List Creator</h1>
        <p className="text-gray-400 mb-8">Plan your shots</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 List Sections</h2>
            {sections.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.section}</span>
                <span className="text-gray-400">{s.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📸 By Event Type</h2>
            {byEvent.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{e.event}</span>
                <span className="text-gray-400">{e.typical}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Shot List Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}