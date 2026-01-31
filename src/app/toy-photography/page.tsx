'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ToyPhotographyPage() {
  const genres = [
    { genre: 'Action Figures', examples: 'Star Wars, Marvel, DC', scale: '1:12, 1:6', tip: 'Articulation key for posing' },
    { genre: 'LEGO', examples: 'Minifigs, sets, MOCs', scale: 'Minifig scale', tip: 'Clean bricks, no dust' },
    { genre: 'Model Kits', examples: 'Gundam, vehicles, dioramas', scale: '1:144 to 1:35', tip: 'Painting adds realism' },
    { genre: 'Vintage Toys', examples: 'Retro figures, tin toys', scale: 'Various', tip: 'Nostalgia sells' },
    { genre: 'Designer Toys', examples: 'Funko, Kaws, Be@rbrick', scale: 'Various', tip: 'Clean minimal backgrounds' },
    { genre: 'Diecast', examples: 'Hot Wheels, 1:18 cars', scale: '1:64 to 1:18', tip: 'Realistic road dioramas' }
  ];

  const cameraSettings = [
    { setting: 'Aperture', value: 'f/4 - f/8', reason: 'Balance DOF with sharpness' },
    { setting: 'Focal Length', value: '50-100mm macro', reason: 'Close focus, natural perspective' },
    { setting: 'Distance', value: 'Eye level of toy', reason: 'Create immersion' },
    { setting: 'Tripod', value: 'Essential', reason: 'Precise framing, long exposures' }
  ];

  const lightingSetups = [
    { setup: 'Natural Window', desc: 'Soft diffused daylight', best: 'Simple setups, beginners' },
    { setup: 'LED Panels', desc: 'Continuous adjustable light', best: 'Consistent results' },
    { setup: 'Speedlites', desc: 'Flash with modifiers', best: 'Action freeze, dramatic' },
    { setup: 'Practical Lights', desc: 'LEDs in diorama', best: 'Lightsabers, fires, glows' }
  ];

  const dioramaTips = [
    'Use forced perspective for depth',
    'Real dirt and sand add scale',
    'Cotton for smoke/clouds',
    'Water gel for wet effects',
    'LED strips for ambient glow',
    'Model railroad supplies work great',
    'Cork bark for rocks/trees',
    'Fishing line for hanging elements'
  ];

  const postProcessing = [
    'Remove dust spots (clone stamp)',
    'Add atmospheric haze',
    'Color grade for mood',
    'Add motion blur to elements',
    'Composite multiple exposures',
    'Add lens flares for energy blasts',
    'Create light saber/laser effects',
    'Add depth fog in post'
  ];

  const communityTips = [
    'Instagram: #toyphotography',
    'Join toy photography groups',
    'Enter contests and challenges',
    'Collaborate with other photographers',
    'Tell stories with your shots',
    'Create series and narratives',
    'Share BTS and setup shots',
    'Engage with toy communities'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤖 Toy Photography</h1>
        <p className="text-gray-400 mb-8">Bring action figures and collectibles to life</p>

        <h2 className="text-2xl font-bold mb-4">🎭 Popular Genres</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {genres.map((g, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{g.genre}</h3>
              <p className="text-sm text-gray-400">{g.examples}</p>
              <p className="text-xs text-blue-400">Scale: {g.scale}</p>
              <p className="text-xs text-green-400 mt-1">💡 {g.tip}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">💡 Lighting Setups</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {lightingSetups.map((l, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{l.setup}</h3>
              <p className="text-sm text-gray-400">{l.desc}</p>
              <p className="text-xs text-green-400 mt-1">Best: {l.best}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((s, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{s.setting}</div>
              <div className="text-green-400 w-36">{s.value}</div>
              <div className="text-gray-400 text-sm flex-1">{s.reason}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🏗️ Diorama Tips</h2>
            {dioramaTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💻 Post-Processing</h2>
            {postProcessing.map((p, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{p}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">👥 Community</h2>
            {communityTips.map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{c}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}