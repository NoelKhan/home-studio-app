'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface NightSubject {
  id: string;
  name: string;
  icon: string;
  description: string;
  settings: { setting: string; value: string }[];
  challenges: string[];
  tips: string[];
}

export default function NightPhotographyPage() {
  const [selectedSubject, setSelectedSubject] = useState('cityscape');

  const subjects: NightSubject[] = [
    {
      id: 'cityscape',
      name: 'Cityscapes',
      icon: '🌃',
      description: 'Capture city lights, skylines, and urban environments at night.',
      settings: [
        { setting: 'Mode', value: 'M (Manual)' },
        { setting: 'Aperture', value: 'f/8-f/11' },
        { setting: 'Shutter', value: '10-30 seconds' },
        { setting: 'ISO', value: '100-400' },
        { setting: 'WB', value: 'Tungsten or Custom' }
      ],
      challenges: ['Mixed lighting', 'Harsh contrast', 'Wind shake', 'Flare from lights'],
      tips: [
        'Shoot during blue hour for best sky color',
        'Use small aperture for starburst effects',
        'Bracket exposures for HDR blending',
        'Scout locations during daylight'
      ]
    },
    {
      id: 'astro',
      name: 'Astrophotography',
      icon: '⭐',
      description: 'Photograph stars, Milky Way, and night sky phenomena.',
      settings: [
        { setting: 'Mode', value: 'M (Manual)' },
        { setting: 'Aperture', value: 'f/2.8 or widest' },
        { setting: 'Shutter', value: '15-25 sec (500 rule)' },
        { setting: 'ISO', value: '1600-6400' },
        { setting: 'WB', value: 'Auto or 4000K' }
      ],
      challenges: ['Star trailing', 'High noise at ISO', 'Finding focus', 'Light pollution'],
      tips: [
        '500 Rule: 500÷focal length = max shutter',
        'For 18mm lens: 500÷18 = ~27 seconds max',
        'Use Live View + magnification to focus on stars',
        'New moon nights, away from cities'
      ]
    },
    {
      id: 'portrait',
      name: 'Night Portraits',
      icon: '👤',
      description: 'Photograph people with city lights or night backgrounds.',
      settings: [
        { setting: 'Mode', value: 'M (Manual)' },
        { setting: 'Aperture', value: 'f/1.8-f/2.8' },
        { setting: 'Shutter', value: '1/60 or faster' },
        { setting: 'ISO', value: '800-3200' },
        { setting: 'Flash', value: 'On, rear curtain sync' }
      ],
      challenges: ['Subject blur', 'Harsh flash', 'Color casts', 'Focusing difficulty'],
      tips: [
        'Use rear curtain sync for motion trails behind subject',
        'Diffuse or bounce flash for softer light',
        'Underexpose ambient by 1-2 stops for drama',
        'Use AF-assist beam or pre-focus'
      ]
    },
    {
      id: 'moon',
      name: 'Moon Photography',
      icon: '🌕',
      description: 'Capture detailed surface features of the moon.',
      settings: [
        { setting: 'Mode', value: 'M (Manual)' },
        { setting: 'Aperture', value: 'f/8-f/11' },
        { setting: 'Shutter', value: '1/125-1/250' },
        { setting: 'ISO', value: '100-200' },
        { setting: 'Focal Length', value: '200mm+ (longer is better)' }
      ],
      challenges: ['Moon is very bright', 'Needs telephoto lens', 'Atmospheric distortion'],
      tips: [
        'Moon is sunlit - use Sunny 16 as starting point',
        'Expose for moon, not surroundings',
        'Use mirror lockup to reduce shake',
        'Best detail at quarter phases (shadows)'
      ]
    },
    {
      id: 'lowlight',
      name: 'Low Light Events',
      icon: '🎭',
      description: 'Concerts, parties, and indoor events with minimal light.',
      settings: [
        { setting: 'Mode', value: 'M or Av' },
        { setting: 'Aperture', value: 'f/1.8-f/2.8 (widest)' },
        { setting: 'Shutter', value: '1/60 minimum' },
        { setting: 'ISO', value: '1600-6400' },
        { setting: 'AF', value: 'Center point only' }
      ],
      challenges: ['Motion blur', 'High noise', 'AF hunting', 'Changing colors'],
      tips: [
        'Fast prime lens (50mm f/1.8) is essential',
        'Accept higher ISO - noise is better than blur',
        'Use center AF point for reliability',
        'Auto WB usually handles mixed lighting'
      ]
    },
    {
      id: 'fireworks',
      name: 'Fireworks',
      icon: '🎆',
      description: 'Capture bursting firework displays with full trails.',
      settings: [
        { setting: 'Mode', value: 'M (Bulb)' },
        { setting: 'Aperture', value: 'f/8-f/11' },
        { setting: 'Shutter', value: '2-8 seconds (Bulb)' },
        { setting: 'ISO', value: '100-200' },
        { setting: 'Focus', value: 'Manual, set to infinity' }
      ],
      challenges: ['Timing', 'Smoke buildup', 'Overexposure', 'Wind direction'],
      tips: [
        'Use Bulb mode - open for launch, close after burst',
        'Black card technique for multiple bursts',
        'Position upwind to avoid smoke',
        'Arrive early for best spot'
      ]
    }
  ];

  const currentSubject = subjects.find(s => s.id === selectedSubject) || subjects[0];

  const essentialGear = [
    { item: 'Sturdy Tripod', icon: '🎋', reason: 'Essential for long exposures' },
    { item: 'Remote Shutter', icon: '📱', reason: 'RC-6 or intervalometer for Bulb' },
    { item: 'Fast Lens', icon: '🔭', reason: '50mm f/1.8 or similar' },
    { item: 'Flashlight', icon: '🔦', reason: 'For light painting & finding gear' },
    { item: 'Extra Batteries', icon: '🔋', reason: 'Cold + long exposure = drain' },
    { item: 'Lens Hood', icon: '⬛', reason: 'Blocks stray light flare' }
  ];

  const canon550dNightLimits = [
    { spec: 'Max ISO', value: '6400 (H: 12800)', note: 'Enable H in C.Fn I-2' },
    { spec: 'Max Shutter', value: '30 sec + Bulb', note: 'Bulb requires remote' },
    { spec: 'Long Exp NR', value: 'Available', note: 'C.Fn II-1 (doubles time)' },
    { spec: 'High ISO NR', value: '4 levels', note: 'C.Fn II-2' },
    { spec: 'AF Sensitivity', value: 'EV -0.5', note: 'May struggle in dark' },
    { spec: 'Sensor', value: 'APS-C 18MP', note: '1.6x crop factor' }
  ];

  const noiseManagement = [
    { title: 'Shoot RAW', tip: 'More flexibility in post for noise reduction' },
    { title: 'Expose Right', tip: 'Brighter exposure = less shadow noise' },
    { title: 'Stack Images', tip: 'Average multiple frames to reduce noise' },
    { title: 'Use Lowest ISO', tip: 'When shutter/aperture allow' },
    { title: 'Enable Long Exp NR', tip: 'For exposures over 1 second' },
    { title: 'Post-Processing', tip: 'Lightroom/DxO have excellent NR' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌙 Night Photography</h1>
        <p className="text-gray-400 mb-8">Master low-light shooting with your Canon 550D</p>

        {/* Subject Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {subjects.map(subj => (
            <button
              key={subj.id}
              onClick={() => setSelectedSubject(subj.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedSubject === subj.id
                  ? 'bg-indigo-600 ring-2 ring-indigo-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{subj.icon}</div>
              <div className="text-xs font-medium">{subj.name}</div>
            </button>
          ))}
        </div>

        {/* Selected Subject Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center text-3xl">
              {currentSubject.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentSubject.name}</h2>
              <p className="text-gray-400">{currentSubject.description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Settings */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-3">⚙️ Recommended Settings</h3>
              <div className="space-y-2">
                {currentSubject.settings.map((s, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-400">{s.setting}</span>
                    <span className="font-mono text-white">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Challenges */}
            <div className="bg-red-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-red-400 mb-3">⚠️ Challenges</h3>
              <ul className="space-y-2 text-sm">
                {currentSubject.challenges.map((ch, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-red-400">•</span>
                    {ch}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tips */}
            <div className="md:col-span-2 bg-yellow-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-400 mb-3">💡 Pro Tips</h3>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                {currentSubject.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Essential Gear */}
        <h2 className="text-2xl font-bold mb-4">🎒 Essential Gear</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {essentialGear.map((gear, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 flex items-center gap-4">
              <div className="text-3xl">{gear.icon}</div>
              <div>
                <h3 className="font-semibold">{gear.item}</h3>
                <p className="text-sm text-gray-400">{gear.reason}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Canon 550D Night Specs */}
        <h2 className="text-2xl font-bold mb-4">📷 Canon 550D Night Capabilities</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Specification</th>
                <th className="px-4 py-3 text-left">Value</th>
                <th className="px-4 py-3 text-left">Note</th>
              </tr>
            </thead>
            <tbody>
              {canon550dNightLimits.map((spec, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-gray-800' : 'bg-gray-750'}>
                  <td className="px-4 py-3 font-medium">{spec.spec}</td>
                  <td className="px-4 py-3 font-mono text-blue-400">{spec.value}</td>
                  <td className="px-4 py-3 text-sm text-gray-400">{spec.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Noise Management */}
        <h2 className="text-2xl font-bold mb-4">🔇 Noise Management</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {noiseManagement.map((nm, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400 mb-2">{nm.title}</h3>
              <p className="text-sm text-gray-300">{nm.tip}</p>
            </div>
          ))}
        </div>

        {/* 500 Rule Calculator */}
        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⭐ 500 Rule for Star Photography</h2>
          <p className="text-gray-300 mb-4">Calculate maximum shutter speed before stars trail:</p>
          
          <div className="bg-gray-900/50 rounded-lg p-4 font-mono text-center mb-4">
            <div className="text-2xl mb-2">Max Shutter = 500 ÷ (Focal Length × 1.6)</div>
            <div className="text-gray-400 text-sm">1.6 = Canon 550D crop factor</div>
          </div>

          <div className="grid sm:grid-cols-4 gap-4 text-center">
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-sm text-gray-400">18mm</div>
              <div className="text-xl font-bold text-blue-400">~17 sec</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-sm text-gray-400">24mm</div>
              <div className="text-xl font-bold text-blue-400">~13 sec</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-sm text-gray-400">35mm</div>
              <div className="text-xl font-bold text-blue-400">~9 sec</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-sm text-gray-400">50mm</div>
              <div className="text-xl font-bold text-blue-400">~6 sec</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
