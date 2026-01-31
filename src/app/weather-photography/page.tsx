'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WeatherPhotographyPage() {
  const conditions = [
    { weather: 'Overcast', advantage: 'Soft, even light' },
    { weather: 'Partly cloudy', advantage: 'Dynamic skies' },
    { weather: 'Stormy', advantage: 'Drama, contrast' },
    { weather: 'Fog', advantage: 'Mystery, mood' },
    { weather: 'Rain', advantage: 'Reflections, mood' }
  ];

  const techniques = [
    { technique: 'Weather sealing', why: 'Protect gear' },
    { technique: 'Rain cover', why: 'Extended shooting' },
    { technique: 'Lens hood', why: 'Prevent droplets' },
    { technique: 'Fast shutter', why: 'Freeze rain/snow' },
    { technique: 'Slow shutter', why: 'Motion blur' }
  ];

  const tips = [
    'Bad weather = good photos',
    'Embrace drama',
    'Protect your gear',
    'Check forecasts',
    'Storm front timing',
    'Post-rain clarity',
    'Overcast portraits',
    'Dynamic light changes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌦️ Weather Photography</h1>
        <p className="text-gray-400 mb-8">Using weather for impact</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">⛅ Conditions</h2>
            {conditions.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.weather}</span>
                <span className="text-gray-500">{c.advantage}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{t.technique}</span>
                <span className="text-gray-500">{t.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Weather Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}