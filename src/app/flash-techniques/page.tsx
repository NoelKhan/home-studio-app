'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface FlashTechnique {
  id: string;
  name: string;
  icon: string;
  description: string;
  howTo: string[];
  settings: { setting: string; value: string }[];
  whenToUse: string[];
  avoid: string[];
}

export default function FlashTechniquesPage() {
  const [selectedTechnique, setSelectedTechnique] = useState('bounce');

  const techniques: FlashTechnique[] = [
    {
      id: 'bounce',
      name: 'Bounce Flash',
      icon: '⬆️',
      description: 'Redirect flash off ceiling or walls for soft, diffused light.',
      howTo: [
        'Point Speedlite head toward ceiling (45-90°)',
        'Use white or neutral colored ceiling',
        'Increase flash power +1 to +2 stops',
        'Watch for color casts from colored walls'
      ],
      settings: [
        { setting: 'Flash Mode', value: 'E-TTL II' },
        { setting: 'FEC', value: '+0.7 to +2' },
        { setting: 'Bounce Angle', value: '45-90° up' },
        { setting: 'Aperture', value: 'f/2.8-f/5.6' }
      ],
      whenToUse: ['Indoor portraits', 'Events', 'Receptions', 'White/neutral ceilings'],
      avoid: ['Outdoors', 'High ceilings (>12ft)', 'Colored ceilings', 'No walls nearby']
    },
    {
      id: 'fill',
      name: 'Fill Flash',
      icon: '☀️',
      description: 'Use flash to fill harsh shadows in bright outdoor conditions.',
      howTo: [
        'Set camera for correct ambient exposure',
        'Enable flash (direct or with diffuser)',
        'Set FEC to -1 to -2 stops for natural look',
        'Balance flash with ambient light'
      ],
      settings: [
        { setting: 'Mode', value: 'Av or M' },
        { setting: 'FEC', value: '-0.7 to -2' },
        { setting: 'Flash', value: 'On (forced)' },
        { setting: 'Max Sync', value: '1/200 or HSS' }
      ],
      whenToUse: ['Backlit subjects', 'Midday sun shadows', 'Window light portraits'],
      avoid: ['When natural light looks good', 'Very far subjects', 'Flash restrictions']
    },
    {
      id: 'slow-sync',
      name: 'Slow Sync Flash',
      icon: '🌙',
      description: 'Combine flash with slow shutter to capture ambient light.',
      howTo: [
        'Set slow shutter (1/8 to 2 seconds)',
        'Use tripod or brace camera',
        'Flash freezes subject, ambient creates background',
        'Try rear curtain for trailing motion'
      ],
      settings: [
        { setting: 'Mode', value: 'M or Tv' },
        { setting: 'Shutter', value: '1/8 - 2 sec' },
        { setting: 'Sync', value: '1st or 2nd curtain' },
        { setting: 'ISO', value: '100-400' }
      ],
      whenToUse: ['Night portraits', 'Neon backgrounds', 'Motion + frozen subject'],
      avoid: ['Handheld (blur risk)', 'Subject must stay still', 'Windy conditions']
    },
    {
      id: 'rear-curtain',
      name: 'Rear Curtain Sync',
      icon: '🏃',
      description: 'Flash fires at END of exposure for natural motion trails.',
      howTo: [
        'Enable 2nd curtain sync in flash settings',
        'Use slow shutter (1/15 or slower)',
        'Motion blur appears BEHIND the subject',
        'More natural than front curtain'
      ],
      settings: [
        { setting: 'Flash Sync', value: '2nd Curtain' },
        { setting: 'Shutter', value: '1/15 or slower' },
        { setting: 'Mode', value: 'M or Tv' },
        { setting: 'FEC', value: '0 to -1' }
      ],
      whenToUse: ['Moving subjects', 'Light trails behind subject', 'Sports with blur'],
      avoid: ['Static subjects (no difference)', 'Very fast action', 'When freezing motion only']
    },
    {
      id: 'off-camera',
      name: 'Off-Camera Flash',
      icon: '📡',
      description: 'Position flash away from camera for dramatic directional lighting.',
      howTo: [
        'Use Canon optical wireless (ST-E2 or 580EX as master)',
        'Built-in flash can trigger external Speedlite',
        'Position flash 45° to subject',
        'Use light stand or assistant'
      ],
      settings: [
        { setting: 'Built-in', value: 'Master mode (Menu)' },
        { setting: 'External', value: 'Slave mode' },
        { setting: 'Ratio', value: 'As desired' },
        { setting: 'FEC', value: 'Adjust per unit' }
      ],
      whenToUse: ['Portraits', 'Product shots', 'Creative lighting', 'Rim lighting'],
      avoid: ['Bright sunlight (overpower issues)', 'Very long distances', 'No line of sight']
    },
    {
      id: 'dragging',
      name: 'Dragging the Shutter',
      icon: '⏱️',
      description: 'Use shutter slower than sync speed to let in more ambient light.',
      howTo: [
        'Set shutter slower than normal (1/30 or slower)',
        'Ambient exposure increases with shutter time',
        'Flash exposure controlled by aperture & power',
        'Balance ambient to flash ratio by adjusting shutter'
      ],
      settings: [
        { setting: 'Mode', value: 'M (Manual)' },
        { setting: 'Shutter', value: '1/30 or slower' },
        { setting: 'Flash', value: 'E-TTL or Manual' },
        { setting: 'ISO', value: 'As needed for ambient' }
      ],
      whenToUse: ['Dark venues', 'Event photography', 'Showing location ambience'],
      avoid: ['Too slow = blur', 'Very bright ambient', 'Shaky hands']
    }
  ];

  const currentTechnique = techniques.find(t => t.id === selectedTechnique) || techniques[0];

  const flashBasics = [
    { term: 'E-TTL II', definition: 'Through-the-lens metering for automatic flash exposure' },
    { term: 'FEC', definition: 'Flash Exposure Compensation - adjust flash brightness' },
    { term: 'Guide Number', definition: 'Flash power rating (GN = Distance × f-stop at ISO 100)' },
    { term: 'Sync Speed', definition: 'Max shutter with flash (550D: 1/200 sec)' },
    { term: 'HSS', definition: 'High Speed Sync - flash at faster than sync speed (requires compatible Speedlite)' },
    { term: 'Recycle Time', definition: 'Time for flash to recharge between fires' }
  ];

  const builtInFlashSpecs = [
    { spec: 'Guide Number', value: '13 (meters @ ISO 100)' },
    { spec: 'Coverage', value: '17mm lens equivalent' },
    { spec: 'Recycle Time', value: '~3 seconds' },
    { spec: 'Sync Speed', value: '1/200 second' },
    { spec: 'FEC Range', value: '±2 stops (1/3 increments)' },
    { spec: 'Wireless', value: 'Master for Canon Speedlites' }
  ];

  const modifiers = [
    { name: 'Diffuser Dome', icon: '⚪', effect: 'Spreads light wider, softer shadows', diy: 'White plastic container' },
    { name: 'Bounce Card', icon: '📋', effect: 'Adds catchlights when bouncing', diy: 'White index card + rubber band' },
    { name: 'Gary Fong', icon: '🥛', effect: 'Omni-directional soft light', diy: 'Translucent cup' },
    { name: 'Softbox', icon: '📦', effect: 'Very soft, directional light', diy: 'White fabric/paper box' },
    { name: 'Grid/Snoot', icon: '🔦', effect: 'Narrow, focused beam', diy: 'Black straws in tube' },
    { name: 'Color Gel', icon: '🎨', effect: 'Change flash color', diy: 'Colored cellophane' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ Flash Techniques</h1>
        <p className="text-gray-400 mb-8">Master flash photography with Canon 550D built-in and Speedlites</p>

        {/* Technique Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {techniques.map(tech => (
            <button
              key={tech.id}
              onClick={() => setSelectedTechnique(tech.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedTechnique === tech.id
                  ? 'bg-yellow-600 ring-2 ring-yellow-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{tech.icon}</div>
              <div className="text-xs font-medium">{tech.name}</div>
            </button>
          ))}
        </div>

        {/* Selected Technique Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center text-3xl">
              {currentTechnique.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentTechnique.name}</h2>
              <p className="text-gray-400">{currentTechnique.description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* How To */}
            <div className="bg-blue-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-3">📝 How To</h3>
              <ol className="space-y-2 text-sm">
                {currentTechnique.howTo.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="bg-blue-600 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">{i+1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Settings */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-green-400 mb-3">⚙️ Settings</h3>
              <div className="space-y-2">
                {currentTechnique.settings.map((s, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-400">{s.setting}</span>
                    <span className="font-mono text-white">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* When To Use */}
            <div className="bg-green-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-green-400 mb-3">✅ When To Use</h3>
              <div className="flex flex-wrap gap-2">
                {currentTechnique.whenToUse.map((use, i) => (
                  <span key={i} className="px-3 py-1 bg-green-900/50 rounded-full text-sm">{use}</span>
                ))}
              </div>
            </div>

            {/* Avoid */}
            <div className="bg-red-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-red-400 mb-3">❌ Avoid When</h3>
              <div className="flex flex-wrap gap-2">
                {currentTechnique.avoid.map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-red-900/50 rounded-full text-sm">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Built-in Flash Specs */}
        <h2 className="text-2xl font-bold mb-4">📷 Canon 550D Built-in Flash</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            {builtInFlashSpecs.map((spec, i) => (
              <div key={i} className="p-4 border-b border-gray-700 sm:border-r last:border-r-0">
                <div className="text-sm text-gray-400">{spec.spec}</div>
                <div className="font-mono text-lg text-yellow-400">{spec.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Flash Terminology */}
        <h2 className="text-2xl font-bold mb-4">📚 Flash Terminology</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {flashBasics.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400 mb-1">{item.term}</h3>
              <p className="text-sm text-gray-300">{item.definition}</p>
            </div>
          ))}
        </div>

        {/* Light Modifiers */}
        <h2 className="text-2xl font-bold mb-4">🎭 Light Modifiers</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {modifiers.map((mod, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{mod.icon}</span>
                <h3 className="font-semibold">{mod.name}</h3>
              </div>
              <p className="text-sm text-gray-300 mb-2">{mod.effect}</p>
              <p className="text-xs text-green-400">💡 DIY: {mod.diy}</p>
            </div>
          ))}
        </div>

        {/* FEC Quick Reference */}
        <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚡ Flash Exposure Compensation Guide</h2>
          <div className="grid sm:grid-cols-5 gap-4 text-center">
            <div className="bg-gray-900/50 rounded-lg p-3">
              <div className="text-xl font-bold text-blue-400">-2</div>
              <div className="text-xs text-gray-300">Very subtle fill</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3">
              <div className="text-xl font-bold text-blue-400">-1</div>
              <div className="text-xs text-gray-300">Natural fill</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3">
              <div className="text-xl font-bold text-white">0</div>
              <div className="text-xs text-gray-300">TTL default</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3">
              <div className="text-xl font-bold text-orange-400">+1</div>
              <div className="text-xs text-gray-300">Bounce compensation</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3">
              <div className="text-xl font-bold text-orange-400">+2</div>
              <div className="text-xs text-gray-300">High ceiling bounce</div>
            </div>
          </div>
          <p className="text-sm text-gray-400 mt-4 text-center">
            Access FEC: Press flash button, then use dial while viewing LCD
          </p>
        </div>
      </main>
    </div>
  );
}
