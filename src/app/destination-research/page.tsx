'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DestinationResearchPage() {
  const sources = [
    { source: 'Photo sites', info: '500px, Flickr, Instagram' },
    { source: 'Travel blogs', info: 'First-hand accounts' },
    { source: 'Local forums', info: 'Insider knowledge' },
    { source: 'Google Earth', info: 'Pre-scouting views' },
    { source: 'Trip Advisor', info: 'Timing, crowds info' }
  ];

  const gather = [
    { info: 'Best viewpoints', why: 'Pre-plan compositions' },
    { info: 'Access routes', why: 'Efficient movement' },
    { info: 'Sunrise/sunset', why: 'Golden hour planning' },
    { info: 'Weather patterns', why: 'Best conditions' },
    { info: 'Local regulations', why: 'Avoid issues' }
  ];

  const tips = [
    'Use multiple sources',
    'Check recent images',
    'Read photographer blogs',
    'Join destination groups',
    'Study Google Street View',
    'Note seasonal differences',
    'Create location lists',
    'Have offline access'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 Destination Research</h1>
        <p className="text-gray-400 mb-8">Know before you go</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📚 Sources</h2>
            {sources.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.source}</span>
                <span className="text-gray-500">{s.info}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Gather Info</h2>
            {gather.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{g.info}</span>
                <span className="text-gray-500">{g.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Research Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}