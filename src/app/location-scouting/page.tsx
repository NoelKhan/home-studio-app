'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LocationScoutingPage() {
  const checklist = [
    { item: 'Light Quality', check: 'Direction, color, availability' },
    { item: 'Power Access', check: 'Outlets, extension cord needs' },
    { item: 'Noise Level', check: 'Traffic, crowds, ambient sound' },
    { item: 'Permits', check: 'Required permissions, costs' },
    { item: 'Accessibility', check: 'Parking, equipment loading' },
    { item: 'Weather Backup', check: 'Indoor alternative, shelter' }
  ];

  const locationTypes = [
    { type: 'Urban', pros: 'Variety, interesting backdrops', cons: 'Crowds, permits, noise' },
    { type: 'Nature', pros: 'Beautiful light, free', cons: 'Weather dependent, travel' },
    { type: 'Indoor', pros: 'Controlled, weather-proof', cons: 'May need rental, lighting' },
    { type: 'Studio', pros: 'Full control, equipment', cons: 'Cost, less variety' }
  ];

  const apps = [
    'Google Maps - satellite view scouting',
    'Sun Surveyor - light direction',
    'Instagram - location inspiration',
    'Peerspace - rentable locations'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📍 Location Scouting</h1>
        <p className="text-gray-400 mb-8">Find the perfect spot for your shoot</p>

        <h2 className="text-2xl font-bold mb-4">✅ Scouting Checklist</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {checklist.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.item}</h3>
              <p className="text-sm text-gray-400">{c.check}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🏙️ Location Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {locationTypes.map((l, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{l.type}</h3>
              <p className="text-sm text-green-400">+ {l.pros}</p>
              <p className="text-xs text-red-400">- {l.cons}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">📱 Helpful Apps</h2>
          {apps.map((a, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{a}</div>)}
        </div>
      </main>
    </div>
  );
}