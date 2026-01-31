'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TripodGuidePage() {
  const types = [
    { type: 'Travel tripod', weight: '2-3 lbs' },
    { type: 'Studio tripod', weight: '5-8 lbs' },
    { type: 'Video tripod', weight: '8-15 lbs' },
    { type: 'Tabletop tripod', weight: '<1 lb' },
    { type: 'Gorilla pod', weight: '1-2 lbs' }
  ];

  const features = [
    { feature: 'Load capacity', look: '3x your gear weight' },
    { feature: 'Height', look: 'Eye level comfortable' },
    { feature: 'Leg locks', look: 'Twist or flip' },
    { feature: 'Material', look: 'Carbon vs aluminum' },
    { feature: 'Head type', look: 'Ball vs pan/tilt' }
  ];

  const tips = [
    'Buy once, buy quality',
    'Load rating matters',
    'Carbon for travel',
    'Aluminum for budget',
    'Check extended height',
    'Feet type matters',
    'L-bracket recommended',
    'Center column limits stability'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔱 Tripod Guide</h1>
        <p className="text-gray-400 mb-8">Stable support for sharp images</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.type}</span>
                <span className="text-gray-500">{t.weight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔍 Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.feature}</span>
                <span className="text-gray-500">{f.look}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tripod Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}