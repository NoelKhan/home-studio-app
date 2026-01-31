'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SliderShotsPage() {
  const shotTypes = [
    { shot: 'Reveal', desc: 'Start on object, slide to reveal scene', use: 'Intros, transitions' },
    { shot: 'Tracking', desc: 'Follow subject movement', use: 'Walking, product orbit' },
    { shot: 'Parallax', desc: 'Foreground/background separation', use: 'Depth, cinematic' },
    { shot: 'Push In/Pull Out', desc: 'Move toward or away', use: 'Emphasis, dramatic' }
  ];

  const sliderTypes = [
    { type: 'Manual', length: '24-48 inch', use: 'Budget, simple shots' },
    { type: 'Motorized', length: 'Various', use: 'Repeatable, time-lapse' },
    { type: 'Flywheel', length: '24-36 inch', use: 'Smooth manual control' },
    { type: 'Cable Cam', length: 'Long spans', use: 'Overhead, long distance' }
  ];

  const tips = [
    'Level slider carefully',
    'Slower moves look more professional',
    'Use fluid movements, no jerking',
    'Start and end on static frame',
    'Add slight tilt for dynamic feel',
    'Test full range before recording'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎞️ Slider Shots</h1>
        <p className="text-gray-400 mb-8">Add cinematic motion to your videos</p>

        <h2 className="text-2xl font-bold mb-4">🎬 Shot Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {shotTypes.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.shot}</h3>
              <p className="text-sm text-gray-400">{s.desc}</p>
              <p className="text-xs text-cyan-400">Use: {s.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔧 Slider Types</h2>
            {sliderTypes.map((s, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between"><span className="text-cyan-400">{s.type}</span><span className="text-yellow-400">{s.length}</span></div>
                <p className="text-xs text-gray-400">{s.use}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Slider Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}