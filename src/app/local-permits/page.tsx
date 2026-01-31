'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LocalPermitsPage() {
  const types = [
    { permit: 'National park', varies: 'By country/park' },
    { permit: 'Commercial shoot', varies: 'Usually required' },
    { permit: 'Drone flight', varies: 'Country-specific' },
    { permit: 'Tripod use', varies: 'Some locations' }
  ];

  const countries = [
    { country: 'USA', note: 'NPS permits for commercial' },
    { country: 'Japan', note: 'Generally relaxed' },
    { country: 'France', note: 'Monument restrictions' },
    { country: 'Dubai', note: 'Drone banned in many areas' }
  ];

  const tips = [
    'Research before traveling',
    'Contact local tourism',
    'Join local photo groups',
    'Carry permits always',
    'Know commercial vs personal',
    'Understand drone rules',
    'Respect restrictions',
    'Budget for permit fees'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📋 Local Permits</h1>
        <p className="text-gray-400 mb-8">Know before you go</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📝 Permit Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.permit}</span>
                <span className="text-gray-400">{t.varies}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🌍 By Country</h2>
            {countries.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.country}</span>
                <span className="text-gray-400 text-xs">{c.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Permit Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}