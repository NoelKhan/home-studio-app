'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExtremeSportsPage() {
  const sports = [
    { sport: 'Base jumping', needs: 'Fast shutter, anticipation' },
    { sport: 'Wingsuit flying', needs: 'Aerial platforms, timing' },
    { sport: 'Big wave surfing', needs: 'Long lens, jet ski access' },
    { sport: 'Freestyle motocross', needs: 'Panning, trick timing' },
    { sport: 'Parkour', needs: 'Urban, multiple angles' }
  ];

  const safety = [
    { concern: 'Personal safety', action: 'Stay behind barriers' },
    { concern: 'Athlete safety', action: 'Don\'t distract' },
    { concern: 'Gear protection', action: 'Weatherproof, backup' },
    { concern: 'Communication', action: 'Plan with athletes' },
    { concern: 'Insurance', action: 'Coverage essential' }
  ];

  const tips = [
    'Build athlete trust',
    'Know the sport',
    'Multiple cameras/angles',
    'Remote triggers',
    'High frame rate',
    'Capture emotion',
    'Environmental context',
    'Tell the story'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🪂 Extreme Sports Photography</h1>
        <p className="text-gray-400 mb-8">Adrenaline and adventure</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🔥 Sports Coverage</h2>
            {sports.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.sport}</span>
                <span className="text-gray-500">{s.needs}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">⚠️ Safety First</h2>
            {safety.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.concern}</span>
                <span className="text-gray-500">{s.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Extreme Sports Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}