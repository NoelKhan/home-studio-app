'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CinemagraphPage() {
  const elements = [
    { element: 'Static base', requirement: 'Tripod essential' },
    { element: 'Moving element', requirement: 'Subtle motion best' },
    { element: 'Video source', requirement: '5-10 sec clip' },
    { element: 'Loop point', requirement: 'Seamless transition' },
    { element: 'Export format', requirement: 'GIF or video' }
  ];

  const subjects = [
    { subject: 'Flowing water', impact: 'Classic cinemagraph' },
    { subject: 'Hair/fabric', impact: 'Elegant movement' },
    { subject: 'Steam/smoke', impact: 'Atmospheric' },
    { subject: 'Eyes blinking', impact: 'Portrait drama' },
    { subject: 'Candle flame', impact: 'Subtle warmth' }
  ];

  const tips = [
    'Tripod mandatory',
    'Subtle motion works best',
    'Plan the loop point',
    'Use Flixel or Photoshop',
    'Mask carefully',
    'Short loops ideal',
    'Reduce file size',
    'Hypnotic when done well'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔄 Cinemagraph</h1>
        <p className="text-gray-400 mb-8">Living photographs</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{e.element}</span>
                <span className="text-gray-500">{e.requirement}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎯 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.subject}</span>
                <span className="text-gray-500">{s.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Cinemagraph Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}