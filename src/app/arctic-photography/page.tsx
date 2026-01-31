'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ArcticPhotographyPage() {
  const destinations = [
    { place: 'Iceland', highlight: 'Accessible, diverse' },
    { place: 'Svalbard', highlight: 'Polar bears, ice' },
    { place: 'Greenland', highlight: 'Icebergs, remote' },
    { place: 'Norway (Arctic)', highlight: 'Northern lights' },
    { place: 'Antarctica', highlight: 'Ultimate adventure' }
  ];

  const subjects = [
    { subject: 'Northern lights', best: 'Winter, clear skies' },
    { subject: 'Ice formations', best: 'Glaciers, icebergs' },
    { subject: 'Wildlife', best: 'Bears, penguins, seals' },
    { subject: 'Landscapes', best: 'Stark beauty' },
    { subject: 'Midnight sun', best: 'Summer months' }
  ];

  const tips = [
    'Extreme cold prep essential',
    'Battery cold protection',
    'Layered clothing system',
    'Tripod for auroras',
    'Wide aperture lenses',
    'Expedition cruises access',
    'Patience required',
    'Otherworldly results'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">❄️ Arctic Photography</h1>
        <p className="text-gray-400 mb-8">Polar photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📍 Top Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{d.place}</span>
                <span className="text-gray-500">{d.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📸 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.subject}</span>
                <span className="text-gray-500">{s.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Arctic Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}