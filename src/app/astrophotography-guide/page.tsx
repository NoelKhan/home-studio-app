'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AstrophotographyGuidePage() {
  const subjects = [
    { subject: 'Milky Way', season: 'Summer best' },
    { subject: 'Star trails', season: 'Year round' },
    { subject: 'Aurora', season: 'Winter polar' },
    { subject: 'Moon', season: 'Monthly cycle' },
    { subject: 'Deep sky', season: 'Clear dark skies' }
  ];

  const settings = [
    { setting: '500 rule', formula: '500/focal length = max seconds' },
    { setting: 'Aperture', formula: 'Wide open (f/2.8 or faster)' },
    { setting: 'ISO', formula: '3200-6400 typical' },
    { setting: 'Focus', formula: 'Manual on stars' },
    { setting: 'Mode', formula: 'Manual everything' }
  ];

  const tips = [
    'Dark sky location essential',
    'New moon phase best',
    'Check weather/clouds',
    'Blue hour for landscape',
    'Use star tracker',
    'Multiple exposures stack',
    'Light pollution filter',
    'Patience rewarded'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⭐ Astrophotography Guide</h1>
        <p className="text-gray-400 mb-8">Capturing the night sky</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🌌 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.subject}</span>
                <span className="text-gray-500">{s.season}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.setting}</span>
                <span className="text-gray-500 text-xs">{s.formula}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Astro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}