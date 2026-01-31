'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SlowShutterPage() {
  const techniques = [
    { technique: 'Waterfalls/Rivers', shutter: '0.5 - 4 sec', effect: 'Silky smooth water', nd: '6-10 stop ND' },
    { technique: 'Ocean Waves', shutter: '1 - 30 sec', effect: 'Misty, ethereal', nd: '6-10 stop ND' },
    { technique: 'Cloud Movement', shutter: '30 sec - 5 min', effect: 'Streaky clouds', nd: '10-15 stop ND' },
    { technique: 'Crowd Removal', shutter: '2 - 5 min', effect: 'People disappear', nd: '10+ stop ND' },
    { technique: 'Car Light Trails', shutter: '10 - 30 sec', effect: 'Streaking lights', nd: 'Usually none needed' },
    { technique: 'Star Trails', shutter: '30 min - 4 hr', effect: 'Circular star paths', nd: 'None' }
  ];

  const ndFilters = [
    { stops: '3 stops (ND8)', factor: '8x', useCase: 'Slight motion blur, wider aperture in daylight' },
    { stops: '6 stops (ND64)', factor: '64x', useCase: 'Waterfalls in shade, moving clouds' },
    { stops: '10 stops (ND1000)', factor: '1000x', useCase: 'Long exposure in daylight, silky water' },
    { stops: '15 stops', factor: '32000x', useCase: 'Multi-minute exposures in bright sun' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual or Bulb', reason: 'Full control of exposure time' },
    { setting: 'Aperture', value: 'f/8 - f/16', reason: 'Sharp + helps lengthen exposure' },
    { setting: 'ISO', value: '100 (lowest)', reason: 'Maximize exposure time, minimize noise' },
    { setting: 'Focus', value: 'Manual, pre-focused', reason: 'AF fails through dark ND filters' },
    { setting: 'Image Stabilization', value: 'OFF on tripod', reason: 'Can cause micro-shake' },
    { setting: 'Long Exposure NR', value: 'Optional', reason: 'Reduces hot pixels, doubles time' }
  ];

  const workflow = [
    { step: 1, action: 'Compose and focus WITHOUT filter' },
    { step: 2, action: 'Switch to manual focus, lock it' },
    { step: 3, action: 'Set base exposure (no filter)' },
    { step: 4, action: 'Calculate new exposure with ND' },
    { step: 5, action: 'Attach ND filter carefully' },
    { step: 6, action: 'Cover viewfinder (light leak)' },
    { step: 7, action: 'Trigger with remote, use Bulb if needed' },
    { step: 8, action: 'Check histogram and adjust' }
  ];

  const exposureCalc = [
    { base: '1/60', nd6: '1 sec', nd10: '15 sec', nd15: '8 min' },
    { base: '1/30', nd6: '2 sec', nd10: '30 sec', nd15: '16 min' },
    { base: '1/15', nd6: '4 sec', nd10: '1 min', nd15: '32 min' },
    { base: '1/8', nd6: '8 sec', nd10: '2 min', nd15: '64 min' }
  ];

  const tips = [
    'Use apps for ND exposure calculation',
    'Check for light leaks around filter',
    'Cover viewfinder during long exposures',
    'Bring multiple ND strengths',
    'Variable NDs cause X pattern vignetting',
    'Shoot RAW for maximum flexibility',
    'Watch for wind moving tripod',
    'Consider stacking exposures vs one long one'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌊 Slow Shutter Photography</h1>
        <p className="text-gray-400 mb-8">Create motion blur and ethereal effects with long exposures</p>

        <h2 className="text-2xl font-bold mb-4">🎯 Techniques & Settings</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{t.technique}</h3>
              <p className="text-sm text-green-400">Shutter: {t.shutter}</p>
              <p className="text-sm text-purple-400">Effect: {t.effect}</p>
              <p className="text-xs text-yellow-400 mt-1">ND: {t.nd}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🕶️ ND Filter Guide</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {ndFilters.map((nd, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold text-purple-400 w-32">{nd.stops}</div>
              <div className="text-yellow-400 w-20">{nd.factor}</div>
              <div className="text-gray-400 text-sm flex-1">{nd.useCase}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🧮 Exposure Calculator</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-4 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Base (no ND)</div><div>+ 6 stops</div><div>+ 10 stops</div><div>+ 15 stops</div>
          </div>
          {exposureCalc.map((e, i) => (
            <div key={i} className="grid grid-cols-4 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-blue-400">{e.base}</div>
              <div>{e.nd6}</div>
              <div>{e.nd10}</div>
              <div>{e.nd15}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📋 Workflow Steps</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {workflow.map((w) => (
            <div key={w.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[180px]">
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm mb-2">{w.step}</div>
              <p className="text-sm">{w.action}</p>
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
          <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}