'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FrozenActionPage() {
  const subjects = [
    { subject: 'Athletes/Sports', shutter: '1/1000-1/4000', tip: 'Track with AI Servo, anticipate peak' },
    { subject: 'Birds in Flight', shutter: '1/2000-1/4000', tip: 'Fast AF tracking essential' },
    { subject: 'Water Drops', shutter: 'Flash 1/16+', tip: 'Dark room, flash freezes' },
    { subject: 'Kids/Pets', shutter: '1/500-1/1000', tip: 'Continuous shooting mode' },
    { subject: 'Dancers/Jumps', shutter: '1/500-1/1000', tip: 'Catch peak moment' },
    { subject: 'Vehicles', shutter: '1/1000-1/2000', tip: 'Pre-focus on predicted path' }
  ];

  const techniques = [
    { technique: 'Fast Shutter', how: 'Use 1/1000+ shutter speed', pro: 'Simple, daylight', con: 'Needs lots of light' },
    { technique: 'Flash Freeze', how: 'Low power flash in dark', pro: 'Sharpest results', con: 'Setup required' },
    { technique: 'Pre-focus Zone', how: 'Focus on spot, wait for subject', pro: 'Reliable', con: 'Less flexibility' },
    { technique: 'AI Tracking', how: 'Camera tracks moving subject', pro: 'Flexible framing', con: 'May lose focus' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Shutter Priority (Tv) or Manual', reason: 'Control freeze effect' },
    { setting: 'Shutter', value: '1/500 - 1/8000', reason: 'Faster = sharper freeze' },
    { setting: 'ISO', value: 'Auto (capped) or high', reason: 'Maintain fast shutter' },
    { setting: 'AF Mode', value: 'AI Servo / AF-C', reason: 'Track moving subjects' },
    { setting: 'Drive', value: 'Continuous High', reason: 'Capture peak moment' },
    { setting: 'AF Points', value: 'Zone or Group', reason: 'Keep subject in focus area' }
  ];

  const lightingTips = [
    'Bright daylight is your friend',
    'Open shade eliminates harsh shadows',
    'Overcast = soft, even light',
    'High ISO allows faster shutter indoors',
    'Flash adds light AND freezes action',
    'Consider high-speed sync flash'
  ];

  const anticipation = [
    'Learn the sport/activity patterns',
    'Watch for tells before action',
    'Pre-focus on key positions',
    'Shoot continuous, review later',
    'Peak action often predictable',
    'Practice timing with less critical shots'
  ];

  const commonIssues = [
    { issue: 'Motion blur', fix: 'Faster shutter speed or more light' },
    { issue: 'Out of focus', fix: 'Use AI Servo, more AF points' },
    { issue: 'Missed peak', fix: 'Continuous drive, anticipate' },
    { issue: 'Dark images', fix: 'Raise ISO, add light' },
    { issue: 'Too static', fix: 'Slight motion blur can add dynamism' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🥏 Frozen Action Photography</h1>
        <p className="text-gray-400 mb-8">Freeze split-second moments crystal clear</p>

        <h2 className="text-2xl font-bold mb-4">🎯 Subject Settings</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {subjects.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{s.subject}</h3>
              <p className="text-sm text-green-400">Shutter: {s.shutter}</p>
              <p className="text-xs text-gray-400 mt-1">💡 {s.tip}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🔧 Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{t.technique}</h3>
              <p className="text-sm text-gray-400">{t.how}</p>
              <p className="text-xs text-green-400 mt-1">+ {t.pro}</p>
              <p className="text-xs text-red-400">- {t.con}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((s, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-24">{s.setting}</div>
              <div className="text-green-400 w-48">{s.value}</div>
              <div className="text-gray-400 text-sm flex-1">{s.reason}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Lighting Tips</h2>
            {lightingTips.map((l, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-yellow-400">•</span>{l}</div>)}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🧠 Anticipation</h2>
            {anticipation.map((a, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{a}</div>)}
          </div>
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Common Issues</h2>
            {commonIssues.map((c, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-red-400">✗ {c.issue}</span>
                <span className="text-green-400 text-xs ml-2">→ {c.fix}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}