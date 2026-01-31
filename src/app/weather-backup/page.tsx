'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WeatherBackupPage() {
  const conditions = [
    { weather: 'Rain', backup: 'Indoor location, covered area' },
    { weather: 'Harsh Sun', backup: 'Open shade, earlier/later time' },
    { weather: 'Wind', backup: 'Sheltered location, studio' },
    { weather: 'Cold', backup: 'Indoor, shorter outdoor bursts' },
    { weather: 'Extreme Heat', backup: 'Air-conditioned, dawn/dusk' }
  ];

  const planning = [
    { item: 'Check forecast 3+ days out', status: 'Essential' },
    { item: 'Identify backup location', status: 'Essential' },
    { item: 'Communicate plan with client', status: 'Essential' },
    { item: 'Pack weather gear', status: 'Recommended' },
    { item: 'Set reschedule policy', status: 'Recommended' }
  ];

  const tips = [
    'Overcast = perfect portrait light',
    'Rain can be dramatic/romantic',
    'Golden hour beats any weather',
    'Have umbrellas for crew and gear',
    'Protect equipment first',
    'Communicate early about changes',
    'Include weather clause in contract',
    'Sometimes "bad" weather = best photos'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌧️ Weather Backup</h1>
        <p className="text-gray-400 mb-8">Plan for weather contingencies</p>

        <h2 className="text-2xl font-bold mb-4">☁️ Weather Solutions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {conditions.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{c.weather}</h3>
              <p className="text-sm text-gray-400">Backup: {c.backup}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Planning Checklist</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{p.item}</span>
                <span className={p.status === 'Essential' ? 'text-red-400' : 'text-yellow-400'}>{p.status}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Weather Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}