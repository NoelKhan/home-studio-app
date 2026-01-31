'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SteelWoolPage() {
  const safetyRules = [
    { rule: 'Location', detail: 'Away from dry grass, buildings, flammable materials - concrete, rock, water ideal' },
    { rule: 'Fire Safety', detail: 'Bring fire extinguisher and water, check local fire regulations' },
    { rule: 'Clothing', detail: 'Long sleeves, pants, closed shoes, hat - sparks will hit you' },
    { rule: 'Eye Protection', detail: 'Safety glasses essential - sparks can fly toward camera' },
    { rule: 'Permissions', detail: 'Get permission for location, notify local authorities if needed' },
    { rule: 'Spotter', detail: 'Never shoot alone - have someone watch for fires' }
  ];

  const equipmentNeeded = [
    { item: 'Steel Wool', spec: '#0000 (finest) burns best', essential: true },
    { item: 'Whisk', spec: 'Metal kitchen whisk to hold wool', essential: true },
    { item: 'Cable/Rope', spec: '2-3 ft, attach to whisk', essential: true },
    { item: 'Lighter', spec: '9V battery works great too', essential: true },
    { item: 'Tripod', spec: 'Sturdy for long exposures', essential: true },
    { item: 'Remote Shutter', spec: 'Trigger without shake', essential: true },
    { item: 'Fire Extinguisher', spec: 'Safety first', essential: true },
    { item: 'Gloves', spec: 'Protect hands from heat', essential: false }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual or Bulb', reason: 'Control entire spin duration' },
    { setting: 'Aperture', value: 'f/8 - f/11', reason: 'Sharp trails, good DOF' },
    { setting: 'Shutter', value: '10-30 seconds', reason: 'Match spin duration' },
    { setting: 'ISO', value: '100 - 400', reason: 'Low noise, trails are bright' },
    { setting: 'Focus', value: 'Manual, pre-focused', reason: 'Focus on spinner position' },
    { setting: 'White Balance', value: 'Daylight or Auto', reason: 'Warm tones look best' }
  ];

  const spinningTechniques = [
    { technique: 'Overhead Spin', desc: 'Spin above head in circle', result: 'Classic orb shape' },
    { technique: 'Side Spin', desc: 'Spin vertically beside body', result: 'Wall of sparks' },
    { technique: 'Figure 8', desc: 'Move rope in figure 8 pattern', result: 'Complex overlapping trails' },
    { technique: 'Walking Spin', desc: 'Walk while spinning', result: 'Tunnel of light' },
    { technique: 'Low Spin', desc: 'Spin close to ground/water', result: 'Reflections, ground spray' }
  ];

  const locationIdeas = [
    'Under bridges or tunnels - contained sparks, reflections',
    'Near water - reflections double the effect',
    'Abandoned buildings (with permission)',
    'Rocky beaches - safe surface',
    'Concrete parking structures',
    'Snow covered areas - contrast and safety'
  ];

  const creativeTips = [
    'Stuff wool loosely in whisk for longer burn',
    'Pull wool apart slightly before lighting',
    '9V battery on steel wool ignites it instantly',
    'Spin at consistent speed for even trails',
    'Try different colored backgrounds',
    'Multiple exposures = layered effects',
    'Add colored gels to background flash',
    'Try different spin patterns each shot'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔥 Steel Wool Photography</h1>
        <p className="text-gray-400 mb-8">Create spectacular fire spark circles</p>

        {/* Safety First */}
        <div className="bg-red-900/30 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-red-400">🚨 SAFETY FIRST - READ BEFORE ATTEMPTING</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {safetyRules.map((item, i) => (
              <div key={i}>
                <h3 className="font-semibold text-red-400">{item.rule}</h3>
                <p className="text-sm text-gray-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Equipment */}
        <h2 className="text-2xl font-bold mb-4">🛠️ Equipment Needed</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {equipmentNeeded.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <span className={item.essential ? 'text-green-400' : 'text-yellow-400'}>{item.essential ? '✓' : '○'}</span>
                <div>
                  <h3 className="font-semibold">{item.item}</h3>
                  <p className="text-sm text-gray-400">{item.spec}</p>
                </div>
              </div>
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

        {/* Spinning Techniques */}
        <h2 className="text-2xl font-bold mb-4">🌀 Spinning Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {spinningTechniques.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{item.technique}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-sm text-yellow-400">→ {item.result}</p>
            </div>
          ))}
        </div>

        {/* Location & Tips */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📍 Location Ideas</h2>
            {locationIdeas.map((l, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{l}</div>)}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Creative Tips</h2>
            {creativeTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}