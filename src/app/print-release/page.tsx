'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrintReleasePage() {
  const includes = [
    { item: 'Personal Printing', desc: 'Home, local print shops' },
    { item: 'Photo Books', desc: 'Personal photo books' },
    { item: 'Gifts', desc: 'Calendars, canvas, etc.' },
    { item: 'Home Display', desc: 'Framing, wall art' }
  ];

  const excludes = [
    { item: 'Commercial Use', desc: 'Advertising, marketing' },
    { item: 'Resale', desc: 'Selling prints' },
    { item: 'Stock Photography', desc: 'Licensing to others' },
    { item: 'Alterations', desc: 'Major edits without permission' }
  ];

  const tips = [
    'Include with digital file delivery',
    'State photographer retains copyright',
    'Specify credit requirements',
    'Define what\'s allowed clearly',
    'Consider print quality disclaimer',
    'Different from model release',
    'Can combine with digital release',
    'Update as needed'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖨️ Print Release</h1>
        <p className="text-gray-400 mb-8">Client printing authorization</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Typically Includes</h2>
            {includes.map((i, idx) => (
              <div key={idx} className="mb-2">
                <span className="text-green-400 font-semibold">{i.item}</span>
                <p className="text-xs text-gray-400">{i.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">❌ Typically Excludes</h2>
            {excludes.map((e, i) => (
              <div key={i} className="mb-2">
                <span className="text-red-400 font-semibold">{e.item}</span>
                <p className="text-xs text-gray-400">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Print Release Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}