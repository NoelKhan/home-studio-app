'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExposureAppsPage() {
  const lightMeters = [
    { app: 'Lux Light Meter', feature: 'Incident light' },
    { app: 'myLightMeter', feature: 'Film shooting' },
    { app: 'Light Meter Free', feature: 'Basic metering' },
    { app: 'Pocket Light Meter', feature: 'Spot metering' }
  ];

  const calculators = [
    { app: 'PhotoPills', feature: 'All-in-one planning' },
    { app: 'Exposure Calculator', feature: 'ND filter math' },
    { app: 'NDCalc', feature: 'Long exposure' },
    { app: 'SetMyCamera', feature: 'Depth of field' }
  ];

  const tips = [
    'Calibrate to camera',
    'Use for film shooting',
    'ND filter calculations',
    'Long exposure math',
    'Check multiple readings',
    'Incident vs reflected',
    'Great for video',
    'Backup to real meter'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">☀️ Exposure Apps</h1>
        <p className="text-gray-400 mb-8">Light metering tools</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">💡 Light Meters</h2>
            {lightMeters.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{l.app}</span>
                <span className="text-gray-400">{l.feature}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🔢 Calculators</h2>
            {calculators.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{c.app}</span>
                <span className="text-gray-400">{c.feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Exposure App Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}