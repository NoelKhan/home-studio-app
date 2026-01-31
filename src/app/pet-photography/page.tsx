'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function PetPhotographyPage() {
  const [selectedPet, setSelectedPet] = useState('dog');

  const petTypes = [
    { id: 'dog', name: 'Dogs', icon: '🐕' },
    { id: 'cat', name: 'Cats', icon: '🐱' },
    { id: 'bird', name: 'Birds', icon: '🐦' },
    { id: 'small', name: 'Small Pets', icon: '🐹' }
  ];

  const tipsByPet: Record<string, string[]> = {
    dog: [
      'Exercise before shoot to calm energy',
      'Use treats and squeaky toys for attention',
      'Shoot at their eye level',
      'Fast shutter (1/250+) for action',
      'Capture ears perked with sounds',
      'Golden hour outdoor sessions work great'
    ],
    cat: [
      'Let them explore the space first',
      'Use feather toys for alert expressions',
      'Patience - wait for them to settle',
      'Window light is perfect for cats',
      'Capture the slow blink (trust signal)',
      'Macro for whisker and eye details'
    ],
    bird: [
      'Fast shutter (1/500+) for movement',
      'Cover distracting cage backgrounds',
      'Natural light from window',
      'Get on their level',
      'Patience for posed moments',
      'Focus on the eye'
    ],
    small: [
      'Contained shooting area (box, tube)',
      'Macro lens or close-up filters',
      'Very fast shutter - they\'re quick!',
      'Treats for positioning',
      'Watch for stress signs',
      'Props at their scale'
    ]
  };

  const settings = [
    { setting: 'Mode', value: 'Aperture Priority (Av) or Manual', reason: 'Control DOF, adjust shutter as needed' },
    { setting: 'Aperture', value: 'f/2.8 - f/5.6', reason: 'Blur background, focus on eyes' },
    { setting: 'Shutter', value: '1/250 minimum, 1/500+ for action', reason: 'Freeze movement' },
    { setting: 'ISO', value: 'Auto (100-1600)', reason: 'Maintain fast shutter' },
    { setting: 'AF Mode', value: 'AI Servo', reason: 'Track moving subjects' },
    { setting: 'Drive', value: 'Continuous', reason: 'Capture best expressions' }
  ];

  const attentionGetters = [
    { tool: 'Squeaky Toy', effect: 'Alert ears, head tilt', best: 'Dogs' },
    { tool: 'Treat held by lens', effect: 'Direct eye contact', best: 'Dogs, Cats' },
    { tool: 'Feather toy', effect: 'Playful, hunting pose', best: 'Cats' },
    { tool: 'Clicking/kissing sounds', effect: 'Curious expression', best: 'All' },
    { tool: 'Phone sounds (animals)', effect: 'Confused, alert look', best: 'Dogs, Cats' },
    { tool: 'Helper with toy', effect: 'Action shots, engagement', best: 'All' }
  ];

  const compositionTips = [
    { tip: 'Focus on the eyes', detail: 'Sharp eyes are essential - use single point AF on nearest eye' },
    { tip: 'Get low', detail: 'Shoot from pet\'s eye level for engaging perspective' },
    { tip: 'Use negative space', detail: 'Leave room in direction pet is looking' },
    { tip: 'Capture personality', detail: 'Playful, regal, goofy - show who they are' },
    { tip: 'Include environment', detail: 'Favorite bed, toy, or outdoor spot tells their story' },
    { tip: 'Detail shots', detail: 'Paws, nose, whiskers add variety to gallery' }
  ];

  const commonChallenges = [
    { challenge: 'Black fur exposure', solution: 'Overexpose +0.5 to +1 EV, watch histogram' },
    { challenge: 'White fur exposure', solution: 'Underexpose -0.5 to -1 EV' },
    { challenge: 'Eye reflections', solution: 'Use diffused light, avoid direct flash' },
    { challenge: 'Won\'t stay still', solution: 'Tire them out first, use treats, continuous shooting' },
    { challenge: 'Scared of camera', solution: 'Let them sniff it, shoot from distance with long lens' },
    { challenge: 'Indoor low light', solution: 'Window light, raise ISO, use flash bounced off ceiling' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🐾 Pet Photography</h1>
        <p className="text-gray-400 mb-8">Capture your furry, feathered, and scaled friends</p>

        {/* Pet Type Selector */}
        <div className="flex flex-wrap gap-3 mb-8">
          {petTypes.map(pet => (
            <button
              key={pet.id}
              onClick={() => setSelectedPet(pet.id)}
              className={`px-5 py-3 rounded-xl transition ${selectedPet === pet.id ? 'bg-orange-600' : 'bg-gray-800 hover:bg-gray-700'}`}
            >
              <span className="text-2xl mr-2">{pet.icon}</span>
              {pet.name}
            </button>
          ))}
        </div>

        {/* Tips by Pet */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">{petTypes.find(p => p.id === selectedPet)?.icon} {petTypes.find(p => p.id === selectedPet)?.name} Tips</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {tipsByPet[selectedPet]?.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-orange-400">•</span>
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {settings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-24">{row.setting}</div>
              <div className="text-green-400 w-48">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Attention Getters */}
        <h2 className="text-2xl font-bold mb-4">🎾 Attention Getters</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {attentionGetters.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400 mb-1">{item.tool}</h3>
              <p className="text-sm text-gray-400">{item.effect}</p>
              <p className="text-xs text-blue-400 mt-1">Best for: {item.best}</p>
            </div>
          ))}
        </div>

        {/* Composition */}
        <h2 className="text-2xl font-bold mb-4">🖼️ Composition Tips</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {compositionTips.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-1">{item.tip}</h3>
              <p className="text-sm text-gray-400">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Challenges */}
        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Common Challenges</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {commonChallenges.map((item, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <p className="text-red-400 text-sm mb-1">❌ {item.challenge}</p>
                <p className="text-green-400 text-sm">✓ {item.solution}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}