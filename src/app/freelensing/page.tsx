'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FreeLensingPage() {
  const whatIs = [
    'Detaching lens from camera body while shooting',
    'Tilting/shifting lens manually for selective focus',
    'Creates tilt-shift effect without expensive lens',
    'Light leaks add dreamy, ethereal quality',
    'Completely manual - no autofocus or metering'
  ];

  const effects = [
    { effect: 'Selective Focus', desc: 'Razor-thin focus plane at angle', use: 'Portraits, details' },
    { effect: 'Light Leaks', desc: 'Soft colored glow from gaps', use: 'Vintage, dreamy look' },
    { effect: 'Soft Edges', desc: 'Blur at frame edges', use: 'Vignette alternative' },
    { effect: 'Bokeh Shift', desc: 'Unusual bokeh shapes', use: 'Creative background' },
    { effect: 'Miniature Effect', desc: 'Tilt-shift look', use: 'Cityscapes, crowds' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual (M)', reason: 'No electronic communication with lens' },
    { setting: 'Aperture', value: 'Set on lens before detaching', reason: 'Aperture lever stays at last position' },
    { setting: 'Shutter', value: 'Start 1/125, adjust', reason: 'Expect light changes' },
    { setting: 'ISO', value: 'Auto can help', reason: 'Exposure varies as you tilt' },
    { setting: 'Focus', value: 'Manual by tilting', reason: 'No AF connection' }
  ];

  const technique = [
    { step: 1, action: 'Set aperture wide open on lens' },
    { step: 2, action: 'Set camera to manual mode' },
    { step: 3, action: 'Detach lens, keep close to body' },
    { step: 4, action: 'Hold lens ~2mm from mount' },
    { step: 5, action: 'Tilt lens slightly to shift focus plane' },
    { step: 6, action: 'Move lens closer/further for focus' },
    { step: 7, action: 'Take many shots - it\'s hit or miss!' }
  ];

  const risks = [
    { risk: 'Dust on Sensor', severity: 'High', prevention: 'Work quickly, avoid dusty environments' },
    { risk: 'Dropping Lens', severity: 'High', prevention: 'Use wrist strap, grip firmly' },
    { risk: 'Wrong Exposure', severity: 'Medium', prevention: 'Check histogram constantly' },
    { risk: 'Mirror Damage', severity: 'Low', prevention: 'Don\'t let lens touch mirror (DSLRs)' }
  ];

  const bestLenses = [
    '50mm f/1.8 - cheap, light, great starter',
    '35mm f/1.8 - wider view, more context',
    '85mm f/1.8 - portraits, more working distance',
    'Avoid wide angles - too short, harder to control',
    'Avoid heavy lenses - tiring, hard to hold steady'
  ];

  const tips = [
    'Practice with cheap "nifty fifty" first',
    'Bright conditions = easier to see/focus',
    'Use neck strap, hold camera with one hand',
    'Reverse lens for macro-like effects',
    'More tilt = more extreme focus shift',
    'Pull lens away slightly for infinity focus',
    'Slight rotation creates horizontal blur',
    'Shoot bursts - focus shifts constantly'
  ];

  const alternatives = [
    'LensBaby - purpose-built for this effect',
    'Tilt-shift lens - precision, expensive',
    'Extension tubes - macro without removing lens',
    'Post-processing - fake tilt-shift blur'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Freelensing</h1>
        <p className="text-gray-400 mb-8">Dreamy tilt-shift effects with any lens</p>

        {/* Warning */}
        <div className="bg-yellow-900/30 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-3 text-yellow-400">⚠️ Risk Warning</h2>
          <p className="text-sm text-gray-400 mb-3">Freelensing exposes your sensor to dust and risks dropping your lens. Proceed with caution!</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {risks.map((r, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <h3 className={`font-semibold ${r.severity === 'High' ? 'text-red-400' : r.severity === 'Medium' ? 'text-yellow-400' : 'text-green-400'}`}>{r.risk}</h3>
                <p className="text-xs text-gray-400">{r.prevention}</p>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">✨ What is Freelensing?</h2>
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          {whatIs.map((w, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{w}</div>)}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎨 Effects You Can Create</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {effects.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{e.effect}</h3>
              <p className="text-sm text-gray-400">{e.desc}</p>
              <p className="text-xs text-green-400 mt-1">Use: {e.use}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📋 Technique Steps</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {technique.map((t) => (
            <div key={t.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[180px]">
              <div className="w-7 h-7 rounded-full bg-purple-600 flex items-center justify-center font-bold text-sm mb-2">{t.step}</div>
              <p className="text-sm">{t.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.setting}:</span>
                <span className="text-gray-400 ml-1 text-xs">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔍 Best Lenses</h2>
            {bestLenses.map((l, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{l}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Tips</h2>
            {tips.slice(0, 5).map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔄 Alternatives</h2>
            {alternatives.map((a, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{a}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}