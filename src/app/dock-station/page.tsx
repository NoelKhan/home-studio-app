'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DockStationPage() {
  const features = [
    { feature: 'USB Ports', need: 'Connect peripherals' },
    { feature: 'Card Reader', need: 'Direct media import' },
    { feature: 'Display Output', need: 'Extra monitors' },
    { feature: 'Ethernet', need: 'Fast network' },
    { feature: 'Power Delivery', need: 'Laptop charging' }
  ];

  const recommended = [
    { dock: 'CalDigit TS4', connection: 'Thunderbolt 4', ports: '18 ports' },
    { dock: 'OWC Thunderbolt Dock', connection: 'TB3/4', ports: '14 ports' },
    { dock: 'Belkin TB4 Dock', connection: 'Thunderbolt 4', ports: '12 ports' },
    { dock: 'Anker USB-C Hub', connection: 'USB-C', ports: '7-11 ports' }
  ];

  const tips = [
    'Match dock to laptop ports',
    'Check power delivery wattage',
    'Thunderbolt offers most bandwidth',
    'Consider monitor connections',
    'USB-C hubs are more affordable',
    'Get one with card reader built-in',
    'Check compatibility before buying',
    'Quality docks are worth investment'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔌 Dock Station</h1>
        <p className="text-gray-400 mb-8">Expand your laptop connectivity</p>

        <h2 className="text-2xl font-bold mb-4">⭐ Recommended Docks</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {recommended.map((r, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{r.dock}</h3>
              <p className="text-sm text-purple-400">{r.connection}</p>
              <p className="text-xs text-gray-400">{r.ports}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{f.feature}</span>
                <span className="text-gray-400">{f.need}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Dock Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}