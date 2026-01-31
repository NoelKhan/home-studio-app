'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LightningPhotoPage() {
  const methods = [
    { method: 'Long Exposure', desc: 'Leave shutter open, wait for strike', best: 'Night storms' },
    { method: 'Lightning Trigger', desc: 'Sensor fires camera automatically', best: 'Day or night' },
    { method: 'Continuous Shooting', desc: 'Burst mode during activity', best: 'Active storms' },
    { method: 'Video Frame Grab', desc: 'Extract frames from 4K', best: 'Unpredictable storms' }
  ];

  const settings = [
    { time: 'Night', aperture: 'f/5.6-8', iso: '100-400', shutter: '10-30 sec' },
    { time: 'Twilight', aperture: 'f/8-11', iso: '100-200', shutter: '5-15 sec' },
    { time: 'Day (trigger)', aperture: 'f/8-16', iso: '100', shutter: '1/200+' }
  ];

  const safety = [
    'Never shoot in open during storm',
    'Stay in car or sturdy building',
    'Watch storm movement direction',
    'Have escape plan ready',
    'Wait 30 min after last thunder'
  ];

  const tips = [
    'Use weather radar apps',
    'Pre-focus on distant object',
    'Shoot through window if needed',
    'Capture multiple strikes per frame',
    'Include foreground for scale',
    'Stack multiple exposures'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ Lightning Photography</h1>
        <p className="text-gray-400 mb-8">Capture dramatic electrical storms</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Capture Methods</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {methods.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{m.method}</h3>
              <p className="text-sm text-gray-400">{m.desc}</p>
              <p className="text-xs text-cyan-400">Best: {m.best}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Settings by Time</h2>
            {settings.map((s, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{s.time}</span>
                <p className="text-xs text-gray-400">{s.aperture} | ISO {s.iso} | {s.shutter}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Safety First</h2>
            {safety.map((s, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-red-400">•</span>{s}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Lightning Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}