'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DarkroomPrintingPage() {
  const equipment = [
    { item: 'Enlarger', purpose: 'Projects negative', cost: '$100-500' },
    { item: 'Easel', purpose: 'Holds paper flat', cost: '$30-100' },
    { item: 'Timer', purpose: 'Exposure control', cost: '$50-150' },
    { item: 'Safelight', purpose: 'Red/amber light', cost: '$20-50' },
    { item: 'Trays (3)', purpose: 'Chemical baths', cost: '$30-50' },
    { item: 'Tongs', purpose: 'Handle prints', cost: '$10-20' }
  ];

  const papers = [
    { paper: 'Ilford MGIV', type: 'Multigrade RC', look: 'Versatile, popular' },
    { paper: 'Ilford MGFB', type: 'Fiber base', look: 'Archival, rich' },
    { paper: 'Foma', type: 'Budget option', look: 'Good value' },
    { paper: 'Oriental Seagull', type: 'Fiber base', look: 'Deep blacks' }
  ];

  const tips = [
    'Make test strips first',
    'Dodge and burn creatively',
    'Fiber = archival quality',
    'RC = faster processing',
    'Split grade printing',
    'Wash prints thoroughly',
    'Dry flat to avoid curl',
    'Total darkness required'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Darkroom Printing</h1>
        <p className="text-gray-400 mb-8">Traditional printmaking</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🔧 Equipment</h2>
            {equipment.map((e, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-red-400">{e.item}</div>
                <div className="text-gray-500">{e.purpose} • {e.cost}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📄 Papers</h2>
            {papers.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-rose-400">{p.paper}</div>
                <div className="text-gray-500">{p.type} • {p.look}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Printing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}