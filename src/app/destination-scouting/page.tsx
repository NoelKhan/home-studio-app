'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DestinationScoutingPage() {
  const tools = [
    { tool: 'Google Earth', use: 'Satellite views' },
    { tool: 'Instagram geotags', use: 'Photo locations' },
    { tool: 'PhotoPills', use: 'Sun/moon positioning' },
    { tool: 'Weather apps', use: 'Conditions forecast' }
  ];

  const research = [
    { aspect: 'Light direction', find: 'Best time of day' },
    { aspect: 'Crowds', find: 'When to avoid' },
    { aspect: 'Access', find: 'Permits needed?' },
    { aspect: 'Safety', find: 'Local conditions' }
  ];

  const tips = [
    'Virtual scout with street view',
    'Save locations offline',
    'Note GPS coordinates',
    'Plan backup locations',
    'Check recent photos',
    'Join local photo groups',
    'Hire local guides',
    'Visit twice if possible'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 Destination Scouting</h1>
        <p className="text-gray-400 mb-8">Plan before you go</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🛠️ Scouting Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.tool}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Research Points</h2>
            {research.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{r.aspect}</span>
                <span className="text-gray-400">{r.find}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Scouting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}