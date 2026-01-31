'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LocationPermitsPage() {
  const types = [
    { type: 'Film permit', use: 'Commercial shoots' },
    { type: 'Park permit', use: 'National/state parks' },
    { type: 'Street permit', use: 'Public sidewalks' },
    { type: 'Private venue', use: 'Direct from owner' }
  ];

  const costs = [
    { location: 'National parks', range: '$100-500/day' },
    { location: 'City streets', range: '$50-300/day' },
    { location: 'Beaches', range: '$50-200/day' },
    { location: 'Private venues', range: 'Varies widely' }
  ];

  const tips = [
    'Apply early (2-4 weeks)',
    'Check insurance requirements',
    'Know crew size limits',
    'Verify equipment allowed',
    'Get written confirmation',
    'Bring permit on location',
    'Respect time limits',
    'Leave area clean'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📋 Location Permits</h1>
        <p className="text-gray-400 mb-8">Permission to shoot</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📝 Permit Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.type}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">💰 Typical Costs</h2>
            {costs.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{c.location}</span>
                <span className="text-gray-400">{c.range}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Permit Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}