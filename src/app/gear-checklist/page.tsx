'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GearChecklistPage() {
  const essential = [
    { item: 'Camera body', check: '☐' },
    { item: 'Primary lens', check: '☐' },
    { item: 'Batteries (charged)', check: '☐' },
    { item: 'Memory cards (formatted)', check: '☐' },
    { item: 'Charger', check: '☐' }
  ];

  const extras = [
    { item: 'Extra lenses', need: 'Shoot type' },
    { item: 'Flash/lights', need: 'Indoor/low light' },
    { item: 'Tripod', need: 'Long exposure/video' },
    { item: 'Reflector', need: 'Portraits' },
    { item: 'Filters', need: 'Landscape' }
  ];

  const tips = [
    'Make master checklist',
    'Customize per shoot type',
    'Check day before',
    'Test batteries',
    'Format cards',
    'Clean gear',
    'Backup equipment',
    'Don\'t overpack'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✅ Gear Checklist</h1>
        <p className="text-gray-400 mb-8">Never forget essential gear</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🔴 Essential</h2>
            {essential.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{e.item}</span>
                <span className="text-gray-400">{e.check}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🟡 Situational</h2>
            {extras.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{e.item}</span>
                <span className="text-gray-400">{e.need}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Checklist Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}