'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DriveCaddyPage() {
  const types = [
    { type: 'USB 3.0 Dock', speed: '5 Gbps', drives: 'SATA HDDs/SSDs' },
    { type: 'USB-C/TB3 Dock', speed: '10-40 Gbps', drives: 'SATA/NVMe' },
    { type: 'Hot-swap Bay', speed: 'Varies', drives: 'Internal mounting' },
    { type: 'Duplicator', speed: 'Varies', drives: 'Clone drives' }
  ];

  const uses = [
    { use: 'Offload cards', scenario: 'Import from drives' },
    { use: 'Archive access', scenario: 'Old project retrieval' },
    { use: 'Drive cloning', scenario: 'Backup copies' },
    { use: 'Drive testing', scenario: 'Check health' },
    { use: 'Data recovery', scenario: 'Access failing drives' }
  ];

  const tips = [
    'Get USB 3.0 minimum',
    'Consider dual-bay for cloning',
    'Check drive compatibility',
    'Safely eject before removing',
    'Label bare drives clearly',
    'Store drives in protective cases',
    'Keep dock accessible',
    'Don\'t move while active'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🗃️ Drive Caddy</h1>
        <p className="text-gray-400 mb-8">External drive docking solutions</p>

        <h2 className="text-2xl font-bold mb-4">📀 Dock Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {types.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{t.type}</h3>
              <p className="text-sm text-cyan-400">Speed: {t.speed}</p>
              <p className="text-xs text-gray-400">Supports: {t.drives}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Common Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{u.use}</span>
                <span className="text-gray-400">{u.scenario}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Caddy Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}