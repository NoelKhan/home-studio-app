'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WatchPhotoPage() {
  const standardShots = [
    { shot: 'Dial Face', focus: 'Time display, brand' },
    { shot: 'Crown Side', focus: 'Profile, thickness' },
    { shot: 'Case Back', focus: 'Movement, engravings' },
    { shot: 'On Wrist', focus: 'Scale, lifestyle' },
    { shot: 'Band Detail', focus: 'Material, texture' }
  ];

  const timeSettings = [
    { time: '10:10', reason: 'Classic, frames logo, "smile"' },
    { time: '1:50', reason: 'Alternative balanced look' },
    { time: 'Actual', reason: 'Real-time authenticity' }
  ];

  const lighting = [
    { setup: 'Tent/Softbox', effect: 'Even, commercial' },
    { setup: 'Hard Light + Cards', effect: 'Dramatic contrast' },
    { setup: 'Dark Field', effect: 'Glowing edges' },
    { setup: 'Gradient Background', effect: 'Premium feel' }
  ];

  const tips = [
    'Set time to 10:10 (classic)',
    'Clean crystal and case thoroughly',
    'Use macro for dial details',
    'Black velvet absorbs reflections',
    'Show thickness with side shots',
    'Remove protective films',
    'Multiple exposures for compositing',
    'Focus stack for full sharpness'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⌚ Watch Photography</h1>
        <p className="text-gray-400 mb-8">Showcase timepieces beautifully</p>

        <h2 className="text-2xl font-bold mb-4">📷 Standard Shots</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {standardShots.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-amber-400">{s.shot}</h3>
              <p className="text-xs text-gray-400">{s.focus}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🕐 Time Settings</h2>
            {timeSettings.map((t, i) => (
              <div key={i} className="mb-3">
                <span className="text-amber-400 font-bold text-lg">{t.time}</span>
                <p className="text-xs text-gray-400">{t.reason}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Lighting Setups</h2>
            {lighting.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{l.setup}</span>
                <span className="text-gray-400">{l.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Watch Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}