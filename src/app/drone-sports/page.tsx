'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DroneSportsPage() {
  const shots = [
    { shot: 'Follow/chase', technique: 'Active track, smooth' },
    { shot: 'Reveal/flyover', technique: 'Dramatic establishing' },
    { shot: 'Orbit around', technique: 'POI lock, subject focus' },
    { shot: 'Top-down', technique: 'Patterns, formations' },
    { shot: 'Low proximity', technique: 'Dynamic, speed feel' }
  ];

  const regulations = [
    { rule: 'Part 107 (USA)', need: 'Commercial license' },
    { rule: 'Airspace', need: 'Check restrictions' },
    { rule: 'Events', need: 'Permission/waiver' },
    { rule: 'Over people', need: 'Special authorization' },
    { rule: 'VLOS', need: 'Visual line of sight' }
  ];

  const tips = [
    'Know regulations',
    'Pre-flight checklist',
    'Scout locations first',
    'Coordinate with event',
    'Battery management',
    'Weather awareness',
    'Smooth movements',
    'Have spotter/observer'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚁 Drone Sports Photography</h1>
        <p className="text-gray-400 mb-8">Aerial sports coverage</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📷 Shot Types</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{s.shot}</span>
                <span className="text-gray-500">{s.technique}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">⚠️ Regulations</h2>
            {regulations.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{r.rule}</span>
                <span className="text-gray-500">{r.need}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Drone Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}