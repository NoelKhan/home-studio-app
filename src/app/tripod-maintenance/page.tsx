'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TripodMaintenancePage() {
  const checks = [
    { check: 'Leg locks', issue: 'Slipping, tighten' },
    { check: 'Head tension', issue: 'Smooth movement' },
    { check: 'Feet condition', issue: 'Rubber wear' },
    { check: 'Plate fit', issue: 'Secure mounting' }
  ];

  const cleaning = [
    { part: 'Legs', method: 'Rinse, dry fully' },
    { part: 'Locks', method: 'Light lubricant' },
    { part: 'Head', method: 'Don\'t over-lubricate' },
    { part: 'Plate', method: 'Clean cork/rubber' }
  ];

  const tips = [
    'Dry after wet use',
    'Extend legs to dry',
    'Check screws regularly',
    'Sand = disassemble, clean',
    'Salt water = rinse immediately',
    'Store legs down',
    'Tighten before load',
    'Don\'t overtighten'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔩 Tripod Maintenance</h1>
        <p className="text-gray-400 mb-8">Keep your tripod reliable</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🔍 Regular Checks</h2>
            {checks.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{c.check}</span>
                <span className="text-gray-400">{c.issue}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🧹 Cleaning</h2>
            {cleaning.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.part}</span>
                <span className="text-gray-400">{c.method}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tripod Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}