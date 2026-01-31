'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ConcertTipsPage() {
  const settings = [
    { setting: 'Shutter', value: '1/250s minimum', why: 'Freeze movement' },
    { setting: 'Aperture', value: 'f/1.4-2.8', why: 'Max light' },
    { setting: 'ISO', value: 'Auto, 3200-12800', why: 'Variable light' },
    { setting: 'Focus', value: 'Continuous AF', why: 'Moving subjects' },
    { setting: 'Metering', value: 'Spot or center', why: 'Stage lighting' }
  ];

  const rules = [
    { rule: 'First 3 songs', meaning: 'Standard photo pit access' },
    { rule: 'No flash', meaning: 'Almost always' },
    { rule: 'Silent shutter', meaning: 'If available' },
    { rule: 'Stay in pit', meaning: 'Don\'t block audience' },
    { rule: 'No video', meaning: 'Unless credentialed' }
  ];

  const tips = [
    'Know the setlist',
    'Watch for light changes',
    'Capture crowd energy',
    'Wide + tight variety',
    'Anticipate movement',
    'Shoot through songs',
    'Check histogram',
    'Cull ruthlessly later'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎪 Concert Photography Tips</h1>
        <p className="text-gray-400 mb-8">Live show essentials</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Camera Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-cyan-400">{s.setting}: {s.value}</div>
                <div className="text-gray-500">{s.why}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📋 Photo Pit Rules</h2>
            {rules.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{r.rule}</span>
                <span className="text-gray-500">{r.meaning}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Concert Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}