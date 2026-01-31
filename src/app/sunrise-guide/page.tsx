'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SunriseGuidePage() {
  const advantages = [
    { advantage: 'Empty locations', why: 'No crowds' },
    { advantage: 'Fresh air', why: 'Clear atmosphere' },
    { advantage: 'Morning mist', why: 'Atmospheric depth' },
    { advantage: 'Wildlife active', why: 'Dawn activity' },
    { advantage: 'Calmer water', why: 'Better reflections' }
  ];

  const preparation = [
    { step: 'Night before', action: 'Pack gear, clothes' },
    { step: 'Check weather', action: 'Clouds = color' },
    { step: 'Arrive early', action: '1 hour before' },
    { step: 'Use app', action: 'PhotoPills, TPE' },
    { step: 'Bring coffee', action: 'Stay warm, alert' }
  ];

  const tips = [
    'Set multiple alarms',
    'Prep gear night before',
    'Know exact location',
    'Arrive in dark',
    'Blue hour comes first',
    'Best light fleeting',
    'Stay after for mist',
    'Worth the early wake'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌄 Sunrise Guide</h1>
        <p className="text-gray-400 mb-8">Early morning magic</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✨ Advantages</h2>
            {advantages.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{a.advantage}</span>
                <span className="text-gray-500">{a.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📋 Preparation</h2>
            {preparation.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{p.step}</span>
                <span className="text-gray-500">{p.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Sunrise Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}