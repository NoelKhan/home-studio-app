'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HighSpeedPage() {
  const subjects = [
    { subject: 'Water Splash', shutter: '1/2000+', flash: '1/16 or lower', tip: 'Dark room + flash freezes better' },
    { subject: 'Balloon Pop', shutter: 'Flash duration', flash: '1/32 - 1/128', tip: 'Sound trigger essential' },
    { subject: 'Bullet Impact', shutter: 'Flash only', flash: 'Air gap flash', tip: 'Specialized equipment needed' },
    { subject: 'Sports Action', shutter: '1/1000-1/4000', flash: 'Optional', tip: 'Continuous light or daylight' },
    { subject: 'Birds in Flight', shutter: '1/2000-1/4000', flash: 'Optional fill', tip: 'Fast AF tracking crucial' },
    { subject: 'Powder/Dust', shutter: '1/1000+', flash: '1/8 or lower', tip: 'Backlight for drama' }
  ];

  const freezingMethods = [
    { method: 'Fast Shutter', how: '1/1000 - 1/8000 sec', pros: 'Simple, works in daylight', cons: 'Needs lots of light' },
    { method: 'Flash Duration', how: '1/10000+ at low power', pros: 'Works in dark, sharper', cons: 'Setup complexity' },
    { method: 'Combined', how: 'Flash + ambient', pros: 'Best control', cons: 'More complex exposure' }
  ];

  const flashPowerDuration = [
    { power: '1/1 (full)', duration: '~1/1000s', freeze: 'Poor' },
    { power: '1/2', duration: '~1/2000s', freeze: 'Marginal' },
    { power: '1/4', duration: '~1/4000s', freeze: 'OK' },
    { power: '1/8', duration: '~1/8000s', freeze: 'Good' },
    { power: '1/16', duration: '~1/12000s', freeze: 'Better' },
    { power: '1/32', duration: '~1/16000s', freeze: 'Great' },
    { power: '1/64', duration: '~1/20000s', freeze: 'Excellent' },
    { power: '1/128', duration: '~1/35000s', freeze: 'Best' }
  ];

  const triggerTypes = [
    { type: 'Sound Trigger', use: 'Balloon pops, glass breaking', delay: 'Adjustable', diy: 'Arduino + mic' },
    { type: 'Light Gate', use: 'Falling objects, bullets', delay: 'Minimal', diy: 'Laser + photocell' },
    { type: 'Motion Sensor', use: 'Animals, sports', delay: 'Variable', diy: 'PIR or beam-break' },
    { type: 'Contact/Vibration', use: 'Drops hitting surface', delay: 'Direct', diy: 'Piezo sensor' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual', reason: 'Full control essential' },
    { setting: 'Aperture', value: 'f/8-11 (flash) or wide (daylight)', reason: 'Balance DOF and light' },
    { setting: 'Shutter', value: '1/200 (flash sync) or faster', reason: 'Flash freezes, not shutter' },
    { setting: 'ISO', value: '100-400', reason: 'Quality, add light if needed' },
    { setting: 'Focus', value: 'Manual, pre-focused on action zone', reason: 'AF too slow for action' },
    { setting: 'Drive', value: 'Continuous high', reason: 'Capture peak moment' }
  ];

  const tips = [
    'Dark room + flash = sharpest freeze',
    'Lower flash power = faster duration',
    'Multiple flashes for more light at low power',
    'Pre-focus on exact action point',
    'Practice timing without camera first',
    'Triggers give consistent results',
    'Clean up area - this gets messy!',
    'Protect camera from splashes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ High-Speed Photography</h1>
        <p className="text-gray-400 mb-8">Freeze split-second moments invisible to the eye</p>

        <h2 className="text-2xl font-bold mb-4">🎯 Subject Guide</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {subjects.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{s.subject}</h3>
              <p className="text-sm text-green-400">Shutter: {s.shutter}</p>
              <p className="text-sm text-blue-400">Flash: {s.flash}</p>
              <p className="text-xs text-gray-400 mt-1">💡 {s.tip}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">❄️ Freezing Methods</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {freezingMethods.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{m.method}</h3>
              <p className="text-sm text-blue-400">{m.how}</p>
              <p className="text-xs text-green-400 mt-2">+ {m.pros}</p>
              <p className="text-xs text-red-400">- {m.cons}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⚡ Flash Power vs Duration</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Power</div><div>Duration</div><div>Freeze Quality</div>
          </div>
          {flashPowerDuration.map((f, i) => (
            <div key={i} className="grid grid-cols-3 gap-4 p-4 border-t border-gray-700 text-sm">
              <div>{f.power}</div>
              <div className="text-blue-400">{f.duration}</div>
              <div className={f.freeze === 'Best' || f.freeze === 'Excellent' ? 'text-green-400' : f.freeze === 'Great' || f.freeze === 'Better' ? 'text-yellow-400' : 'text-red-400'}>{f.freeze}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎚️ Trigger Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {triggerTypes.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{t.type}</h3>
              <p className="text-sm text-gray-400">{t.use}</p>
              <p className="text-xs text-blue-400 mt-2">DIY: {t.diy}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Camera Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">{s.setting}</span>
                <span className="text-green-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}