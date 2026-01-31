'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TimelinePlanningPage() {
  const elements = [
    { element: 'Buffer time', why: 'Unexpected delays' },
    { element: 'Travel time', why: 'Location changes' },
    { element: 'Setup time', why: 'Gear preparation' },
    { element: 'Break time', why: 'Energy maintenance' }
  ];

  const byEvent = [
    { type: 'Portrait session', typical: '1-2 hours' },
    { type: 'Wedding day', typical: '8-12 hours' },
    { type: 'Corporate event', typical: '2-8 hours' },
    { type: 'Product shoot', typical: 'Per item basis' }
  ];

  const tips = [
    'Build in buffer',
    'Account for delays',
    'Golden hour planning',
    'Client energy levels',
    'Prioritize must-haves',
    'Communicate timeline',
    'Flexible structure',
    'Track actual vs planned'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⏰ Timeline Planning</h1>
        <p className="text-gray-400 mb-8">Manage shoot time</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📊 Timeline Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{e.element}</span>
                <span className="text-gray-400">{e.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📸 Typical Durations</h2>
            {byEvent.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{e.type}</span>
                <span className="text-gray-400">{e.typical}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Timeline Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}