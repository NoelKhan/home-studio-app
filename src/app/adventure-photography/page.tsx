'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AdventurePhotographyPage() {
  const activities = [
    { activity: 'Mountaineering', challenge: 'Altitude, weight' },
    { activity: 'Kayaking', challenge: 'Waterproofing' },
    { activity: 'Paragliding', challenge: 'Compact gear' },
    { activity: 'Caving', challenge: 'Lighting, dust' },
    { activity: 'Diving', challenge: 'Underwater housing' }
  ];

  const gear = [
    { item: 'Action camera', why: 'Rugged, compact' },
    { item: 'Waterproof housing', why: 'Water activities' },
    { item: 'Chest/helmet mount', why: 'POV footage' },
    { item: 'Compact mirrorless', why: 'Quality + portability' },
    { item: 'Drone', why: 'Aerial perspectives' }
  ];

  const tips = [
    'Safety first always',
    'Redundant gear backup',
    'Protect from elements',
    'Secure attachments',
    'Know your activity first',
    'Practice before documenting',
    'Insurance for gear',
    'Epic rewards await'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧗 Adventure Photography</h1>
        <p className="text-gray-400 mb-8">Extreme action capture</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🏔️ Activities</h2>
            {activities.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{a.activity}</span>
                <span className="text-gray-500">{a.challenge}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📷 Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{g.item}</span>
                <span className="text-gray-500">{g.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Adventure Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}