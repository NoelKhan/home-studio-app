'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PanningShotsPage() {
  const subjectSettings = [
    { subject: 'Running Person', speed: '~15 mph', shutter: '1/30 - 1/60', difficulty: 'Medium' },
    { subject: 'Cyclist', speed: '~20 mph', shutter: '1/60 - 1/125', difficulty: 'Medium' },
    { subject: 'City Car', speed: '~30 mph', shutter: '1/60 - 1/125', difficulty: 'Easy' },
    { subject: 'Motorsport', speed: '100+ mph', shutter: '1/125 - 1/250', difficulty: 'Hard' },
    { subject: 'Train', speed: '~60 mph', shutter: '1/60 - 1/125', difficulty: 'Medium' },
    { subject: 'Bird in Flight', speed: 'Variable', shutter: '1/60 - 1/250', difficulty: 'Hard' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Shutter Priority (Tv/S)', reason: 'Control motion blur amount' },
    { setting: 'Shutter Speed', value: 'See subject guide', reason: 'Slower = more blur' },
    { setting: 'Focus Mode', value: 'AI Servo / AF-C', reason: 'Track moving subject' },
    { setting: 'AF Points', value: 'Center or Zone', reason: 'Keep subject in zone' },
    { setting: 'Drive Mode', value: 'Continuous High', reason: 'Multiple attempts per pass' },
    { setting: 'Image Stabilization', value: 'Mode 2 / Panning mode', reason: 'Stabilize vertical only' }
  ];

  const technique = [
    { step: 1, action: 'Pre-focus on the path subject will travel' },
    { step: 2, action: 'Stand parallel to subject path' },
    { step: 3, action: 'Start tracking BEFORE subject enters frame' },
    { step: 4, action: 'Match rotation speed to subject speed' },
    { step: 5, action: 'Fire shutter while smoothly panning' },
    { step: 6, action: 'Continue pan AFTER shutter closes' },
    { step: 7, action: 'Follow through is key - don\'t stop abruptly' }
  ];

  const tips = [
    'Use viewfinder, not LCD for better tracking',
    'Brace elbows against body for stability',
    'Pivot from waist, not just arms',
    'Start with faster shutter, slow down as you improve',
    'Shoot many frames - success rate is low',
    'Background with lines/colors shows blur better',
    'Consistent distance to subject = consistent blur',
    'Monopod helps for long sessions'
  ];

  const commonMistakes = [
    { mistake: 'Subject blurry', fix: 'Shutter too slow or tracking speed mismatch' },
    { mistake: 'Background too sharp', fix: 'Use slower shutter speed' },
    { mistake: 'Vertical blur', fix: 'Enable panning IS mode' },
    { mistake: 'Subject leaves frame', fix: 'Start tracking earlier, use wider lens' },
    { mistake: 'Inconsistent blur', fix: 'Keep panning speed constant throughout' }
  ];

  const goodLocations = [
    'Race tracks - predictable paths, fast subjects',
    'City streets - taxis, buses, cars',
    'Train stations - predictable timing',
    'Cycling events - medium speed, colorful',
    'Running events - marathons, track meets',
    'Airports - planes during takeoff/landing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏃 Panning Photography</h1>
        <p className="text-gray-400 mb-8">Sharp subject with motion-blurred background for speed effect</p>

        <h2 className="text-2xl font-bold mb-4">📊 Subject Settings Guide</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-4 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Subject</div><div>Speed</div><div>Shutter</div><div>Difficulty</div>
          </div>
          {subjectSettings.map((s, i) => (
            <div key={i} className="grid grid-cols-4 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-blue-400">{s.subject}</div>
              <div className="text-gray-400">{s.speed}</div>
              <div className="text-green-400">{s.shutter}</div>
              <div className={s.difficulty === 'Easy' ? 'text-green-400' : s.difficulty === 'Medium' ? 'text-yellow-400' : 'text-red-400'}>{s.difficulty}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-36">{row.setting}</div>
              <div className="text-green-400 w-40">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📋 Technique Steps</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {technique.map((t) => (
            <div key={t.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[180px]">
              <div className="w-7 h-7 rounded-full bg-orange-600 flex items-center justify-center font-bold text-sm mb-2">{t.step}</div>
              <p className="text-sm">{t.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📍 Good Locations</h2>
            {goodLocations.map((l, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{l}</div>)}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Common Mistakes</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {commonMistakes.map((m, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <p className="text-red-400 text-sm">❌ {m.mistake}</p>
                <p className="text-green-400 text-sm">✓ {m.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}