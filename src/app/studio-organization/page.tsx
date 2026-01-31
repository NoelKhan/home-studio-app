'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StudioOrganizationPage() {
  const zones = [
    { zone: 'Shooting Area', items: 'Backdrops, lights, camera position' },
    { zone: 'Equipment Storage', items: 'Shelves, cases, labeled bins' },
    { zone: 'Editing Station', items: 'Computer, monitor, chair' },
    { zone: 'Client Area', items: 'Seating, mirror, changing space' },
    { zone: 'Props Storage', items: 'Organized by category' }
  ];

  const storage = [
    { solution: 'Labeled Bins', use: 'Small accessories, cables' },
    { solution: 'Pegboard', use: 'Frequently used items' },
    { solution: 'Rolling Carts', use: 'Mobile equipment' },
    { solution: 'Backdrop Rack', use: 'Paper, fabric backdrops' },
    { solution: 'Cable Management', use: 'Power, data cables' }
  ];

  const tips = [
    'Everything has a home',
    'Label everything clearly',
    'Store by frequency of use',
    'Keep shooting area clear',
    'Clean and organize weekly',
    'Invest in quality storage'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🗄️ Studio Organization</h1>
        <p className="text-gray-400 mb-8">Create an efficient workspace</p>

        <h2 className="text-2xl font-bold mb-4">📍 Studio Zones</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {zones.map((z, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{z.zone}</h3>
              <p className="text-sm text-gray-400">{z.items}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📦 Storage Solutions</h2>
            {storage.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.solution}</span>
                <span className="text-gray-400">{s.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Organization Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}