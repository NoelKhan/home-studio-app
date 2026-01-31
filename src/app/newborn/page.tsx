'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NewbornPage() {
  const safetyFirst = [
    { rule: 'Never leave baby unattended', detail: 'Spotter or parent always within arm\'s reach' },
    { rule: 'Support head and neck', detail: 'Newborns can\'t support their own heads' },
    { rule: 'Keep room warm', detail: '75-80°F (24-27°C) for comfort and safety' },
    { rule: 'No forced poses', detail: 'Never force a position baby resists' },
    { rule: 'Watch for distress', detail: 'Stop immediately if baby is uncomfortable' },
    { rule: 'Composite dangerous poses', detail: 'Froggy pose and similar are composites, not single shots' }
  ];

  const ageGuide = [
    { age: '5-14 days', desc: 'Ideal newborn window', why: 'Still very sleepy and curly, most poses possible' },
    { age: '2-4 weeks', desc: 'Still possible', why: 'More alert, less curly, some poses harder' },
    { age: '1-3 months', desc: 'Baby portraits', why: 'Different style, more awake expressions' }
  ];

  const poses = [
    { pose: 'Taco/Womb', difficulty: 'Easy', desc: 'Curled on side, hands under chin', safe: 'Very safe' },
    { pose: 'Back Pose', difficulty: 'Easy', desc: 'On back, hands on chest', safe: 'Very safe' },
    { pose: 'Bum Up', difficulty: 'Medium', desc: 'On tummy, bum raised', safe: 'Safe with support' },
    { pose: 'Side Lying', difficulty: 'Easy', desc: 'Lying on side, natural curl', safe: 'Very safe' },
    { pose: 'Chin on Hands', difficulty: 'Hard', desc: 'On tummy, head on hands', safe: 'Needs spotter' },
    { pose: 'Froggy', difficulty: 'Expert', desc: 'Hands under chin, upright', safe: 'COMPOSITE ONLY' }
  ];

  const cameraSettings = [
    { setting: 'Aperture', value: 'f/2.8 - f/4', reason: 'Soft details, dreamy feel' },
    { setting: 'Shutter', value: '1/160+', reason: 'Catch any sudden movement' },
    { setting: 'ISO', value: '200-800', reason: 'Warm rooms need higher ISO' },
    { setting: 'WB', value: 'Custom (warm)', reason: 'Warm tones flatter skin' },
    { setting: 'Focus', value: 'On eyes or closest feature', reason: 'Sharp where it matters' },
    { setting: 'Lens', value: '50-100mm', reason: 'Flattering, not too close' }
  ];

  const lightingTips = [
    'Natural window light is perfect - soft and forgiving',
    'Main light from side creates gentle shadows',
    'Reflector on shadow side fills without harshness',
    'Avoid direct flash - too harsh for delicate skin',
    'Continuous light lets you see exactly what you get',
    'Warm color temperature (3500-5000K) flatters'
  ];

  const sessionTips = [
    'Schedule during baby\'s sleepiest time',
    'Feed baby right before session',
    'White noise helps soothing',
    'Allow 2-4 hours - never rush',
    'Have backup props/wraps ready',
    'Keep poses simple if baby fusses',
    'Parent poses are easy backup plan',
    'Details: hands, feet, lips, ears'
  ];

  const propsSafety = [
    { prop: 'Baskets/Bowls', safety: 'Weighted, shallow, never hang' },
    { prop: 'Wraps', safety: 'Not too tight, breathing room' },
    { prop: 'Blankets', safety: 'Soft, clean, no loose threads' },
    { prop: 'Headbands', safety: 'Loose, no pressure points' },
    { prop: 'Posing Beanbag', safety: 'Firm support, sanitized' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👶 Newborn Photography</h1>
        <p className="text-gray-400 mb-8">Safe and beautiful baby portraits</p>

        {/* Safety First */}
        <div className="bg-red-900/30 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-red-400">🚨 SAFETY FIRST</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {safetyFirst.map((item, i) => (
              <div key={i}>
                <h3 className="font-semibold text-red-400">{item.rule}</h3>
                <p className="text-sm text-gray-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Age Guide */}
        <h2 className="text-2xl font-bold mb-4">📅 Best Age Windows</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {ageGuide.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-blue-400">{item.age}</div>
              <div className="font-semibold mb-1">{item.desc}</div>
              <p className="text-sm text-gray-400">{item.why}</p>
            </div>
          ))}
        </div>

        {/* Poses */}
        <h2 className="text-2xl font-bold mb-4">🎭 Poses & Safety Level</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {poses.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-purple-400">{item.pose}</h3>
                <span className={`text-xs px-2 py-0.5 rounded ${item.difficulty === 'Easy' ? 'bg-green-900 text-green-400' : item.difficulty === 'Medium' ? 'bg-yellow-900 text-yellow-400' : item.difficulty === 'Hard' ? 'bg-orange-900 text-orange-400' : 'bg-red-900 text-red-400'}`}>{item.difficulty}</span>
              </div>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className={`text-xs ${item.safe === 'COMPOSITE ONLY' ? 'text-red-400 font-bold' : 'text-green-400'}`}>{item.safe}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-24">{row.setting}</div>
              <div className="text-green-400 w-32">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Props Safety */}
        <h2 className="text-2xl font-bold mb-4">🧸 Props Safety</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {propsSafety.map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-32">{item.prop}</div>
              <div className="text-yellow-400 text-sm flex-1">{item.safety}</div>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Lighting Tips</h2>
            {lightingTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-yellow-400">•</span>
                {tip}
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Session Tips</h2>
            {sessionTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-pink-400">•</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}