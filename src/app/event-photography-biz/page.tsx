'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EventPhotographyBizPage() {
  const types = [
    { event: 'Corporate events', rate: '$150-400/hr', notes: 'Headshots, conferences' },
    { event: 'Parties/celebrations', rate: '$100-300/hr', notes: 'Birthdays, anniversaries' },
    { event: 'Sports events', rate: '$200-500/hr', notes: 'Games, tournaments' },
    { event: 'Concerts/festivals', rate: '$300-1000/event', notes: 'Media, promotion' },
    { event: 'Trade shows', rate: '$400-800/day', notes: 'Booth, product coverage' }
  ];

  const deliverables = [
    { item: 'Quick turnaround', why: 'Same-day/next-day for social' },
    { item: 'Online gallery', why: 'Easy sharing, downloads' },
    { item: 'High-res files', why: 'Print-ready for client' },
    { item: 'Edited selects', why: 'Best images polished' },
    { item: 'Usage rights', why: 'Commercial use terms' }
  ];

  const tips = [
    'Fast memory cards essential',
    'Bring extra batteries',
    'Scout venue beforehand',
    'Capture key moments list',
    'Blend in, be unobtrusive',
    'Fast turnaround wins clients',
    'Network with planners',
    'Build vendor relationships'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎉 Event Photography Business</h1>
        <p className="text-gray-400 mb-8">Corporate and social events</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Event Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-orange-400">{t.event}: {t.rate}</div>
                <div className="text-gray-500">{t.notes}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📦 Deliverables</h2>
            {deliverables.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{d.item}</span>
                <span className="text-gray-500">{d.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Event Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}