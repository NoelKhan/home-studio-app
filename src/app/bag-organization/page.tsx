'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BagOrganizationPage() {
  const sections = [
    { section: 'Main compartment', contents: 'Body + lenses' },
    { section: 'Top pocket', contents: 'Quick access items' },
    { section: 'Side pockets', contents: 'Batteries, cards' },
    { section: 'Front pouch', contents: 'Filters, cleaning' }
  ];

  const systems = [
    { system: 'Dividers', benefit: 'Customizable' },
    { system: 'Pouches', benefit: 'Organized small items' },
    { system: 'Inserts', benefit: 'Convert any bag' },
    { system: 'Wraps', benefit: 'Flexible protection' }
  ];

  const tips = [
    'Heavy items near back',
    'Most-used accessible',
    'Spare batteries separate',
    'Color-code pouches',
    'Inventory list',
    'Rain cover always',
    'Don\'t overpack',
    'Balance the load'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎒 Bag Organization</h1>
        <p className="text-gray-400 mb-8">Pack efficiently</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📦 Sections</h2>
            {sections.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.section}</span>
                <span className="text-gray-400">{s.contents}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🗂️ Systems</h2>
            {systems.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.system}</span>
                <span className="text-gray-400">{s.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Organization Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}