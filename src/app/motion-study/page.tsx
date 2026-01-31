'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MotionStudyPage() {
  const motionTypes = [
    { type: 'Subject Blur', desc: 'Moving subject, static background', shutter: '1/15 - 1/60', effect: 'Shows speed/movement' },
    { type: 'Camera Blur (Panning)', desc: 'Sharp subject, blurred background', shutter: '1/30 - 1/125', effect: 'Speed with context' },
    { type: 'Multiple Exposure', desc: 'Sequence in one frame', shutter: 'Various', effect: 'Motion path visualization' },
    { type: 'Long Exposure', desc: 'Extended motion trails', shutter: '1s - minutes', effect: 'Fluid, abstract' },
    { type: 'Zoom Blur', desc: 'Zoom during exposure', shutter: '1/4 - 1 sec', effect: 'Radial explosion' },
    { type: 'Frozen Motion', desc: 'Complete stop', shutter: '1/500+', effect: 'Suspended moment' }
  ];

  const artisticUses = [
    { use: 'Dance Photography', technique: 'Slow shutter + flash pop', result: 'Sharp peak, motion trails' },
    { use: 'Sports Action', technique: 'Panning', result: 'Dynamic speed feeling' },
    { use: 'Traffic/Urban', technique: 'Long exposure', result: 'Light streams' },
    { use: 'Nature', technique: 'Slow shutter water', result: 'Silky waterfalls' },
    { use: 'Abstract Art', technique: 'ICM', result: 'Painterly images' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Shutter Priority or Manual', reason: 'Control motion effect' },
    { setting: 'Shutter', value: 'See motion type guide', reason: 'Key creative control' },
    { setting: 'Aperture', value: 'Adjust for exposure', reason: 'Compensate for shutter' },
    { setting: 'ISO', value: 'Lowest possible', reason: 'Allow longer shutters' },
    { setting: 'ND Filter', value: 'For daylight long exposure', reason: 'Reduce light' }
  ];

  const rearCurtainFlash = [
    'Flash fires at END of exposure',
    'Trails BEHIND moving subject',
    'More natural motion direction',
    'Set in camera flash settings',
    'Great for dance, sports, vehicles',
    'Combine with slow shutter (1/15-1/60)'
  ];

  const multiExposure = [
    'In-camera multiple exposure mode',
    'Or composite in post-processing',
    'Same background, moving subject',
    'Use tripod for alignment',
    'Stroboscopic flash alternative',
    'Shows motion path/sequence'
  ];

  const creativeTips = [
    'Break rules intentionally',
    'Motion can be metaphorical',
    'Contrast sharp and blurred elements',
    'Time of day affects available light',
    'ND filters enable slow shutter in daylight',
    'Practice - motion is unpredictable',
    'Review and adjust continuously',
    'Consider what story the motion tells'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌀 Motion Study Photography</h1>
        <p className="text-gray-400 mb-8">Explore and express movement artistically</p>

        <h2 className="text-2xl font-bold mb-4">🎬 Motion Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {motionTypes.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{m.type}</h3>
              <p className="text-sm text-gray-400">{m.desc}</p>
              <p className="text-sm text-green-400">Shutter: {m.shutter}</p>
              <p className="text-xs text-purple-400 mt-1">{m.effect}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎨 Artistic Applications</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {artisticUses.map((a, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{a.use}</h3>
              <p className="text-sm text-blue-400">Technique: {a.technique}</p>
              <p className="text-xs text-gray-400 mt-1">Result: {a.result}</p>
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
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚡ Rear Curtain Flash</h2>
            {rearCurtainFlash.map((r, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{r}</div>)}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Multi-Exposure</h2>
            {multiExposure.map((m, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{m}</div>)}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Creative Tips</h2>
            {creativeTips.map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-orange-400">•</span>{c}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}