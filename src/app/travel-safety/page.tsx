'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TravelSafetyPage() {
  const gearSafety = [
    { tip: 'Don\'t flash expensive gear', why: 'Avoid attracting attention' },
    { tip: 'Inconspicuous bag', why: 'Avoid looking like a target' },
    { tip: 'Insurance', why: 'Cover theft, damage' },
    { tip: 'Record serial numbers', why: 'Recovery, claims' },
    { tip: 'Divide gear', why: 'Don\'t lose everything' }
  ];

  const personal = [
    { area: 'Location awareness', advice: 'Know safe/unsafe areas' },
    { area: 'Night shooting', advice: 'Groups, busy areas' },
    { area: 'Remote locations', advice: 'Tell someone, check in' },
    { area: 'Local contacts', advice: 'Embassy info, guides' },
    { area: 'Health', advice: 'Vaccinations, meds, water' }
  ];

  const tips = [
    'Trust your instincts',
    'Keep gear close',
    'Avoid isolation at night',
    'Know embassy locations',
    'Carry copies of docs',
    'Local emergency numbers',
    'Travel with groups',
    'Keep low profile'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔐 Travel Safety</h1>
        <p className="text-gray-400 mb-8">Stay safe abroad</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Gear Safety</h2>
            {gearSafety.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{g.tip}</span>
                <span className="text-gray-500">{g.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🧍 Personal</h2>
            {personal.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{p.area}</span>
                <span className="text-gray-500">{p.advice}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Safety Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}