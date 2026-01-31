'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MeteorShowerPage() {
  const showers = [
    { name: 'Perseids', peak: 'August 11-13', rate: '100/hour' },
    { name: 'Geminids', peak: 'December 13-14', rate: '120/hour' },
    { name: 'Leonids', peak: 'November 17-18', rate: 'Variable' },
    { name: 'Quadrantids', peak: 'January 3-4', rate: '40/hour' },
    { name: 'Orionids', peak: 'October 21-22', rate: '20/hour' }
  ];

  const settings = [
    { setting: 'Aperture', value: 'f/1.4 - f/2.8' },
    { setting: 'Shutter', value: '15-30 seconds' },
    { setting: 'ISO', value: '3200-6400' },
    { setting: 'Focus', value: 'Manual on stars' },
    { setting: 'Mode', value: 'Continuous shooting' }
  ];

  const tips = [
    'Know radiant point',
    'Aim away from radiant',
    'Shoot all night',
    'Intervalometer essential',
    'Include foreground',
    'Wide angle lens',
    'Stack for trails',
    'Be patient'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">☄️ Meteor Shower Photography</h1>
        <p className="text-gray-400 mb-8">Capturing shooting stars</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📅 Major Showers</h2>
            {showers.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-cyan-400">{s.name}: {s.peak}</div>
                <div className="text-gray-500">{s.rate}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Meteor Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}