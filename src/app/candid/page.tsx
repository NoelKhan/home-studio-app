'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CandidPage() {
  const whatMakesCandid = [
    { aspect: 'Unposed', desc: 'Subject not aware of or ignoring camera' },
    { aspect: 'Authentic Emotion', desc: 'Real reactions, not performed' },
    { aspect: 'Natural Action', desc: 'People doing what they\'d do without camera' },
    { aspect: 'Storytelling', desc: 'Captures genuine moments in life' }
  ];

  const techniques = [
    { technique: 'Zone Focusing', desc: 'Pre-set focus distance, shoot when subject enters zone', settings: 'f/8, pre-focus at 3m, wait for moment' },
    { technique: 'Shoot from Hip', desc: 'Camera at waist level, look away while shooting', settings: 'Wide lens (24-35mm), f/8, fast shutter' },
    { technique: 'Long Lens Distance', desc: 'Stay far away, use telephoto', settings: '85-200mm, blend into background' },
    { technique: 'Be Part of Scene', desc: 'Participate in activity, shoot naturally', settings: 'Any lens, become invisible by belonging' },
    { technique: 'Continuous Burst', desc: 'Shoot sequences to catch best moment', settings: 'High-speed drive, AI Servo focus' },
    { technique: 'Wait and Watch', desc: 'Position yourself, wait for moment to unfold', settings: 'Patience, anticipation, ready camera' }
  ];

  const ethicsGuidelines = [
    { rule: 'Public vs Private', guideline: 'Public spaces generally OK, private spaces need permission' },
    { rule: 'Children', guideline: 'Extra caution, consider getting parent permission' },
    { rule: 'Vulnerable People', guideline: 'Don\'t exploit, consider their dignity' },
    { rule: 'Commercial Use', guideline: 'May need model release for commercial purposes' },
    { rule: 'Delete if Asked', guideline: 'Respect requests to delete photos' },
    { rule: 'Cultural Sensitivity', guideline: 'Research local customs and laws' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Aperture Priority', reason: 'Quick exposure adjustment' },
    { setting: 'Aperture', value: 'f/4 - f/8', reason: 'DOF safety margin for moving subjects' },
    { setting: 'Shutter', value: '1/250 minimum', reason: 'Freeze movement, hand-hold stability' },
    { setting: 'ISO', value: 'Auto (100-3200)', reason: 'Maintain shutter speed in varied light' },
    { setting: 'Focus', value: 'AI Servo / Continuous', reason: 'Track moving subjects' },
    { setting: 'Drive', value: 'Continuous', reason: 'Capture sequences, pick best' }
  ];

  const bestPlaces = [
    { place: 'Markets', why: 'Busy activity, people focused on tasks' },
    { place: 'Cafes', why: 'Relaxed people, conversations, emotions' },
    { place: 'Events', why: 'Natural interactions, celebrations' },
    { place: 'Parks', why: 'Families, couples, relaxed atmosphere' },
    { place: 'Public Transport', why: 'People in thought, unique lighting' },
    { place: 'Street Corners', why: 'Foot traffic, interesting encounters' }
  ];

  const tips = [
    'Dress to blend in - don\'t look like a "photographer"',
    'Small camera or phone = less intimidating',
    'Make eye contact after, smile, defuse tension',
    'Shoot the moment before and after peak action',
    'Watch for repeating patterns in behavior',
    'Golden hour light forgives many sins',
    'Silent shutter mode if available',
    'Have a "cover" - pretend to shoot something else'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Candid Photography</h1>
        <p className="text-gray-400 mb-8">Capture authentic, unposed moments</p>

        {/* What Makes Candid */}
        <h2 className="text-2xl font-bold mb-4">🎯 What Makes It Candid</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {whatMakesCandid.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-blue-400">{item.aspect}</h3>
              <p className="text-sm text-gray-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Techniques */}
        <h2 className="text-2xl font-bold mb-4">🎭 Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {techniques.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-1">{item.technique}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-green-400">{item.settings}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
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

        {/* Best Places */}
        <h2 className="text-2xl font-bold mb-4">📍 Best Locations</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {bestPlaces.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{item.place}</h3>
              <p className="text-sm text-gray-400">{item.why}</p>
            </div>
          ))}
        </div>

        {/* Ethics */}
        <h2 className="text-2xl font-bold mb-4">⚖️ Ethics Guidelines</h2>
        <div className="bg-yellow-900/30 rounded-xl p-6 mb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ethicsGuidelines.map((item, i) => (
              <div key={i}>
                <h3 className="font-semibold text-yellow-400 text-sm">{item.rule}</h3>
                <p className="text-sm text-gray-400">{item.guideline}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {tips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-blue-400">✦</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}