'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SplashPhotosPage() {
  const splashTypes = [
    { type: 'Water Drop Crown', difficulty: 'Hard', setup: 'Drip system + timing', effect: 'Perfect crown splash' },
    { type: 'Product Splash', difficulty: 'Medium', setup: 'Toss product + pour liquid', effect: 'Dynamic product shots' },
    { type: 'Fruit Drop', difficulty: 'Easy', setup: 'Drop fruit into water tank', effect: 'Colorful splashes' },
    { type: 'Pour Shots', difficulty: 'Medium', setup: 'Pour liquid from height', effect: 'Action and flow' },
    { type: 'Liquid Collision', difficulty: 'Expert', setup: 'Two liquids meeting', effect: 'Abstract art' },
    { type: 'Milk/Cream Drops', difficulty: 'Medium', setup: 'Colored liquid on white', effect: 'High contrast art' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual', reason: 'Full control essential' },
    { setting: 'Shutter', value: '1/200-1/250 (sync speed)', reason: 'Flash freezes, not shutter' },
    { setting: 'Aperture', value: 'f/8-11', reason: 'Deep DOF for splash' },
    { setting: 'ISO', value: '100-200', reason: 'Clean images' },
    { setting: 'Focus', value: 'Manual, pre-focused', reason: 'Focus on impact point' }
  ];

  const flashSettings = [
    { power: '1/16 - 1/128', duration: '1/10000+', quality: 'Sharp freeze' },
    { power: '1/4 - 1/8', duration: '1/4000-1/8000', quality: 'OK freeze, brighter' },
    { power: '1/1 - 1/2', duration: '1/1000-1/2000', quality: 'Motion blur, avoid' }
  ];

  const equipmentNeeded = [
    'Flash units (speedlites or strobes)',
    'Wireless triggers',
    'Water tank or container',
    'Background (colored paper/acrylic)',
    'Drip system or pipette',
    'Towels - lots of towels!',
    'Plastic sheeting for protection',
    'Tripod with sturdy head'
  ];

  const timingTips = [
    'Sound triggers for automation',
    'Manual dropping = practice timing',
    'Consistent drop height = consistent splash',
    'Preview with continuous light first',
    'Adjust flash delay for different moments',
    'Crown forms ~100ms after impact'
  ];

  const creativeTips = [
    'Add food coloring to water',
    'Use milk for white splashes',
    'Colored gels on flash for mood',
    'Backlight for transparent liquids',
    'Add glitter or confetti',
    'Combine multiple liquids',
    'Try different viscosities',
    'Freeze colorful items in ice cubes'
  ];

  const cleanup = [
    'Cover everything not waterproof',
    'Have backup towels ready',
    'Elevate electronics',
    'Work near a drain if possible',
    'Keep lens clean between shots',
    'Change water when cloudy'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💦 Splash Photography</h1>
        <p className="text-gray-400 mb-8">Capture the beauty of liquid in motion</p>

        <h2 className="text-2xl font-bold mb-4">🌊 Splash Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {splashTypes.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-blue-400">{s.type}</h3>
                <span className={`text-xs ${s.difficulty === 'Easy' ? 'text-green-400' : s.difficulty === 'Medium' ? 'text-yellow-400' : s.difficulty === 'Hard' ? 'text-orange-400' : 'text-red-400'}`}>{s.difficulty}</span>
              </div>
              <p className="text-sm text-gray-400">{s.setup}</p>
              <p className="text-xs text-purple-400 mt-1">{s.effect}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⚡ Flash Power Guide</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Power</div><div>Duration</div><div>Freeze Quality</div>
          </div>
          {flashSettings.map((f, i) => (
            <div key={i} className="grid grid-cols-3 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-yellow-400">{f.power}</div>
              <div className="text-blue-400">{f.duration}</div>
              <div className={f.quality.includes('Sharp') ? 'text-green-400' : f.quality.includes('OK') ? 'text-yellow-400' : 'text-red-400'}>{f.quality}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((s, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-24">{s.setting}</div>
              <div className="text-green-400 w-40">{s.value}</div>
              <div className="text-gray-400 text-sm flex-1">{s.reason}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎒 Equipment</h2>
            {equipmentNeeded.slice(0, 6).map((e, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{e}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⏱️ Timing</h2>
            {timingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎨 Creative</h2>
            {creativeTips.slice(0, 6).map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-orange-400">•</span>{c}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🧹 Cleanup</h2>
            {cleanup.map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{c}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}