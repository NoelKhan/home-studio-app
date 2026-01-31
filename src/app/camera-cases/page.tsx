'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraCasesPage() {
  const types = [
    { type: 'Hard cases (Pelican)', use: 'Air travel, extreme', protection: 'Maximum' },
    { type: 'Soft pouches', use: 'In-bag protection', protection: 'Light' },
    { type: 'Lens cases', use: 'Individual lenses', protection: 'Moderate' },
    { type: 'Wraps', use: 'Flexible protection', protection: 'Light-moderate' },
    { type: 'Inserts', use: 'Turn any bag into camera bag', protection: 'Moderate' }
  ];

  const brands = [
    { brand: 'Pelican', type: 'Hard cases', price: '$100-500' },
    { brand: 'Peak Design', type: 'Tech pouches, wraps', price: '$30-100' },
    { brand: 'Tenba', type: 'Inserts, pouches', price: '$20-60' },
    { brand: 'Lowepro', type: 'Lens cases', price: '$15-50' },
    { brand: 'Domke', type: 'Wraps', price: '$15-30' }
  ];

  const tips = [
    'Pelican for air travel',
    'Custom foam for fit',
    'Pick-n-pluck foam easy',
    'Wraps = versatile',
    'Label cases clearly',
    'TSA-friendly locks',
    'Check airline size limits',
    'Insurance for expensive gear'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧳 Camera Cases</h1>
        <p className="text-gray-400 mb-8">Protective storage</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">📦 Case Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-gray-300">{t.type}</div>
                <div className="text-gray-500">{t.use} • {t.protection}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-400">🏷️ Top Brands</h2>
            {brands.map((b, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-slate-400">{b.brand}</div>
                <div className="text-gray-500">{b.type} • {b.price}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Case Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-gray-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}