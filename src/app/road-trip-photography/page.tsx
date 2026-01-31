'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RoadTripPhotographyPage() {
  const routes = [
    { route: 'Route 66 (USA)', highlight: 'Americana nostalgia' },
    { route: 'Great Ocean Road', highlight: '12 Apostles' },
    { route: 'Ring Road (Iceland)', highlight: 'Diverse landscapes' },
    { route: 'Pacific Coast Highway', highlight: 'Big Sur, beaches' },
    { route: 'Scottish Highlands', highlight: 'Castles, lochs' }
  ];

  const subjects = [
    { subject: 'Roadside', best: 'Quirky stops' },
    { subject: 'Landscapes', best: 'Viewpoints' },
    { subject: 'Small towns', best: 'Character' },
    { subject: 'The car itself', best: 'Story element' },
    { subject: 'Night driving', best: 'Star trails' }
  ];

  const tips = [
    'Plan flexible itinerary',
    'Leave early for light',
    'Pull over safely',
    'Charge in car',
    'Weather contingencies',
    'Local recommendations',
    'Document the journey',
    'Not just destinations'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚗 Road Trip Photography</h1>
        <p className="text-gray-400 mb-8">The journey is the destination</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🛣️ Epic Routes</h2>
            {routes.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{r.route}</span>
                <span className="text-gray-500">{r.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📸 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.subject}</span>
                <span className="text-gray-500">{s.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Road Trip Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}