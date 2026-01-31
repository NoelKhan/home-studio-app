'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MacroGuidePage() {
  const magnificationLevels = [
    { ratio: '1:10 to 1:4', name: 'Close-up', desc: 'Flowers, small objects, details', gear: 'Close-up filters, short extension' },
    { ratio: '1:4 to 1:2', name: 'Near Macro', desc: 'Insects, jewelry, eyes', gear: 'Macro lens, extension tubes' },
    { ratio: '1:2 to 1:1', name: 'True Macro', desc: 'Tiny details, water drops', gear: 'Dedicated macro lens' },
    { ratio: '1:1 to 5:1', name: 'Super Macro', desc: 'Insect eyes, crystal structures', gear: 'Reversed lens, bellows, stacking' }
  ];

  const gearOptions = [
    { gear: 'Macro Lens', cost: '$$$', quality: 'Best', desc: '90-105mm optimal, 1:1 magnification' },
    { gear: 'Extension Tubes', cost: '$', quality: 'Good', desc: 'No glass, maintains quality, loses light' },
    { gear: 'Close-up Filters', cost: '$', quality: 'Moderate', desc: '+1 to +10 diopter, some quality loss' },
    { gear: 'Reversed Lens', cost: 'Free', quality: 'Good', desc: '50mm reversed = high magnification' },
    { gear: 'Lens Stacking', cost: 'Free', quality: 'Variable', desc: 'Two lenses together, tricky to use' }
  ];

  const cameraSettings = [
    { setting: 'Aperture', value: 'f/8 - f/16', reason: 'DOF razor thin at macro distances' },
    { setting: 'Shutter', value: '1/200+ or flash sync', reason: 'Magnifies camera shake too' },
    { setting: 'ISO', value: '100-400', reason: 'Maximum detail, flash helps' },
    { setting: 'Focus', value: 'Manual + focus rail', reason: 'AF hunts, manual is precise' },
    { setting: 'Flash', value: 'Ring flash or twin flash', reason: 'Even lighting, freeze motion' }
  ];

  const focusStacking = [
    { step: 1, action: 'Mount on tripod with focus rail' },
    { step: 2, action: 'Set manual focus at front of subject' },
    { step: 3, action: 'Take shot, move rail forward slightly' },
    { step: 4, action: 'Repeat until back of subject in focus' },
    { step: 5, action: 'Stack in Photoshop or Helicon Focus' }
  ];

  const subjects = [
    'Insects - eyes, wings, antennae details',
    'Flowers - stamens, pollen, water drops',
    'Water drops - reflections, splashes',
    'Coins, stamps - collector documentation',
    'Jewelry - product shots, gemstone detail',
    'Food - texture, ingredient close-ups',
    'Eyes - human and animal iris detail',
    'Electronics - circuit boards, components'
  ];

  const tips = [
    'Work in still air or use wind block',
    'Early morning = sluggish insects',
    'Spray bottle creates water drops',
    'Black velvet = perfect dark background',
    'Diffused flash prevents harsh shadows',
    'Focus stack for front-to-back sharpness',
    'Live View at 10x for precise focus',
    'Remote shutter eliminates camera shake'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔬 Macro Photography</h1>
        <p className="text-gray-400 mb-8">Reveal the tiny world invisible to the naked eye</p>

        <h2 className="text-2xl font-bold mb-4">📏 Magnification Levels</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {magnificationLevels.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="text-2xl font-bold text-blue-400">{item.ratio}</div>
              <h3 className="font-semibold text-yellow-400">{item.name}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-green-400">{item.gear}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎒 Gear Options</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {gearOptions.map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-36">{item.gear}</div>
              <div className="text-green-400 w-16">{item.cost}</div>
              <div className="text-yellow-400 w-24">{item.quality}</div>
              <div className="text-gray-400 text-sm flex-1">{item.desc}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-24">{row.setting}</div>
              <div className="text-green-400 w-40">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📚 Focus Stacking Steps</h2>
        <div className="flex flex-wrap gap-4 mb-8">
          {focusStacking.map((item) => (
            <div key={item.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[200px]">
              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center font-bold mb-2">{item.step}</div>
              <p className="text-sm">{item.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Popular Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{s}</div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
            {tips.map((t, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}