'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WaterDropsPage() {
  const dropTypes = [
    { type: 'Splash/Crown', desc: 'Drop hitting water surface creates crown shape', difficulty: 'Medium' },
    { type: 'Collision', desc: 'Two drops meeting mid-air', difficulty: 'Hard' },
    { type: 'Umbrella', desc: 'Drop bouncing up through falling drop', difficulty: 'Hard' },
    { type: 'Drip on Surface', desc: 'Drop on flower, leaf, or object', difficulty: 'Easy' },
    { type: 'Refraction', desc: 'Image visible inside water drop', difficulty: 'Medium' }
  ];

  const basicSetup = [
    { item: 'Water Container', desc: 'Shallow dish or tray, dark bottom works well' },
    { item: 'Drip Source', desc: 'IV bag, dropper, valve system, or DIY' },
    { item: 'Tripod', desc: 'Rock solid, no movement allowed' },
    { item: 'Flash', desc: 'Speedlight at 1/16 or lower power for fast duration' },
    { item: 'Macro Lens', desc: '90-105mm macro ideal, or extension tubes' },
    { item: 'Background', desc: 'Colored paper/card for reflection and color' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual', reason: 'Full control essential' },
    { setting: 'Aperture', value: 'f/11 - f/16', reason: 'Deep DOF for sharp drops' },
    { setting: 'Shutter', value: '1/200 (flash sync)', reason: 'Flash freezes motion, not shutter' },
    { setting: 'ISO', value: '100 - 200', reason: 'Maximum quality' },
    { setting: 'Focus', value: 'Manual, pre-focused', reason: 'Focus on splash point' },
    { setting: 'Flash Power', value: '1/16 to 1/128', reason: 'Lower power = faster duration' }
  ];

  const flashDuration = [
    { power: '1/1 (full)', duration: '~1/1000 sec', suitability: 'Too slow' },
    { power: '1/2', duration: '~1/2000 sec', suitability: 'Marginal' },
    { power: '1/8', duration: '~1/8000 sec', suitability: 'Good' },
    { power: '1/16', duration: '~1/12000 sec', suitability: 'Better' },
    { power: '1/64', duration: '~1/20000 sec', suitability: 'Best' }
  ];

  const timingTips = [
    'Use intervalometer or valve controller for consistency',
    'Drop height affects splash size and timing',
    'Count rhythm: release, splash, shoot',
    'Commercial triggers (Pluto, MIOPS) make timing easy',
    'DIY: Arduino + solenoid valve + sensor',
    'Practice timing manually first'
  ];

  const creativeTips = [
    'Add food coloring or milk for different looks',
    'Guar gum thickens water for taller splashes',
    'Colored gels on flash for rainbow effects',
    'Multiple flashes from different angles',
    'Reflective surface doubles the impact',
    'Different liquids: cream, oil, paint'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💧 Water Drop Photography</h1>
        <p className="text-gray-400 mb-8">Freeze liquid sculptures in time</p>

        {/* Drop Types */}
        <h2 className="text-2xl font-bold mb-4">🎯 Drop Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {dropTypes.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-blue-400">{item.type}</h3>
                <span className={`text-xs px-2 py-0.5 rounded ${item.difficulty === 'Easy' ? 'bg-green-900 text-green-400' : item.difficulty === 'Medium' ? 'bg-yellow-900 text-yellow-400' : 'bg-red-900 text-red-400'}`}>{item.difficulty}</span>
              </div>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Basic Setup */}
        <h2 className="text-2xl font-bold mb-4">🛠️ Basic Setup</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {basicSetup.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{item.item}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 w-36">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Flash Duration */}
        <h2 className="text-2xl font-bold mb-4">⚡ Flash Duration Guide</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Power</div><div>Duration</div><div>Suitability</div>
          </div>
          {flashDuration.map((row, i) => (
            <div key={i} className="grid grid-cols-3 gap-4 p-4 border-t border-gray-700 text-sm">
              <div>{row.power}</div>
              <div className="text-blue-400">{row.duration}</div>
              <div className={row.suitability === 'Best' ? 'text-green-400' : row.suitability === 'Better' ? 'text-green-400' : row.suitability === 'Good' ? 'text-yellow-400' : 'text-red-400'}>{row.suitability}</div>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⏱️ Timing Tips</h2>
            {timingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎨 Creative Tips</h2>
            {creativeTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}