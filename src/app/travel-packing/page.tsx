'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TravelPackingPage() {
  const essentials = [
    { item: 'Camera body', notes: 'Backup if possible' },
    { item: 'Lenses', notes: 'Versatile selection' },
    { item: 'Batteries', notes: 'Multiple, charged' },
    { item: 'Memory cards', notes: 'More than needed' },
    { item: 'Chargers/cables', notes: 'Wall + car' }
  ];

  const protection = [
    { item: 'Camera bag', purpose: 'Padded, accessible' },
    { item: 'Rain cover', purpose: 'Weather protection' },
    { item: 'Dry bags', purpose: 'Water/humidity' },
    { item: 'Lens cloths', purpose: 'Cleaning' },
    { item: 'Silica gel', purpose: 'Moisture control' }
  ];

  const tips = [
    'Carry-on camera gear',
    'Insurance documentation',
    'Backup to cloud/drives',
    'Universal adapters',
    'Label everything',
    'Pack light - you will walk',
    'Quick access design',
    'Comfortable bag crucial'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎒 Travel Packing</h1>
        <p className="text-gray-400 mb-8">Gear for the road</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📷 Essentials</h2>
            {essentials.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{e.item}</span>
                <span className="text-gray-500">{e.notes}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🛡️ Protection</h2>
            {protection.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{p.item}</span>
                <span className="text-gray-500">{p.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Packing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}