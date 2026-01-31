'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HomePrintingPage() {
  const printers = [
    { printer: 'Canon PIXMA Pro-200', type: 'Dye ink, 13"', price: '$600', best: 'Color photos' },
    { printer: 'Epson P700', type: 'Pigment, 13"', price: '$800', best: 'B&W, archival' },
    { printer: 'Epson P900', type: 'Pigment, 17"', price: '$1200', best: 'Large format' },
    { printer: 'Canon imagePROGRAF', type: 'Pigment, 17"', price: '$1300', best: 'Pro quality' }
  ];

  const costs = [
    { item: 'Ink sets', range: '$50-200', note: 'Per set of cartridges' },
    { item: 'Photo paper', range: '$0.50-5/sheet', note: 'Depends on size/type' },
    { item: 'ICC profiles', range: 'Free-$50', note: 'Custom profiling' },
    { item: 'Calibration', range: '$100-300', note: 'Monitor/printer' }
  ];

  const tips = [
    'Calculate cost per print',
    'Use genuine ink first',
    'Third-party ink can work',
    'Print regularly to avoid clogs',
    'Store paper flat, dry',
    'Soft proof before printing',
    'Nozzle check weekly',
    'Consider lab for occasional'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖨️ Home Printing</h1>
        <p className="text-gray-400 mb-8">Print your own photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🖨️ Photo Printers</h2>
            {printers.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-indigo-400">{p.printer}</div>
                <div className="text-gray-500">{p.type} • {p.price} • {p.best}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">💰 Ongoing Costs</h2>
            {costs.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-violet-400">{c.item}: {c.range}</div>
                <div className="text-gray-500">{c.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Printing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}