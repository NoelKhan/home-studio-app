'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SmokeArtPage() {
  const smokeSetup = [
    { item: 'Smoke Source', options: 'Incense sticks (best), candle smoke, fog machine', tip: 'Incense gives consistent, controlled plumes' },
    { item: 'Background', options: 'Black velvet, black card, dark fabric', tip: 'Must be far from smoke to stay dark' },
    { item: 'Flash Position', options: 'Side lighting only', tip: '90° to camera, flag light from background' },
    { item: 'Room Conditions', options: 'Still air, then gentle waft', tip: 'AC off, let smoke rise, then disturb gently' },
    { item: 'Distance', options: '2-4 feet from smoke', tip: 'Close enough for detail, room to crop' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual', reason: 'Full control essential' },
    { setting: 'Aperture', value: 'f/8 - f/11', reason: 'Sharp smoke detail' },
    { setting: 'Shutter', value: '1/200 (flash sync)', reason: 'Flash freezes, blocks ambient' },
    { setting: 'ISO', value: '100 - 200', reason: 'Clean blacks, no noise' },
    { setting: 'Focus', value: 'Manual on smoke area', reason: 'Pre-focus where smoke rises' },
    { setting: 'Flash Power', value: '1/8 to 1/32', reason: 'Enough light, fast duration' }
  ];

  const flashSetup = [
    { element: 'Position', desc: '90° to camera axis, pointing at smoke' },
    { element: 'Snoot/Grid', desc: 'Focus light on smoke only, not background' },
    { element: 'Flag/Gobo', desc: 'Block light from hitting lens and background' },
    { element: 'Distance', desc: '2-3 feet from smoke for good coverage' }
  ];

  const shootingTips = [
    'Let incense burn 30 seconds before shooting',
    'Gently waft smoke for interesting shapes',
    'Take hundreds of shots - best are random',
    'Move incense stick slowly for patterns',
    'Use two incense for colliding plumes',
    'Check histogram - background should be pure black',
    'Shoot vertical for tall plumes'
  ];

  const postProcessing = [
    { step: 'Invert Colors', desc: 'White smoke on black becomes black on white' },
    { step: 'Colorize', desc: 'Add gradient maps, hue shifts, split toning' },
    { step: 'Mirror/Flip', desc: 'Create symmetrical patterns' },
    { step: 'Layer/Blend', desc: 'Combine multiple smoke shots' },
    { step: 'Contrast', desc: 'Increase to make smoke pop' },
    { step: 'Clone/Clean', desc: 'Remove unwanted wisps or incense tip' }
  ];

  const safetyTips = [
    'Work in ventilated area - take breaks',
    'Keep flammables away from incense',
    'Have water nearby for fire safety',
    'Don\'t photograph in enclosed space too long',
    'Incense ash can fall - protect surfaces'
  ];

  const creativeIdeas = [
    'Composite smoke with portraits',
    'Create abstract art prints',
    'Simulate magic/supernatural effects',
    'Product photography atmosphere',
    'Double exposure with other images',
    'Animate frames into video loops'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💨 Smoke Art Photography</h1>
        <p className="text-gray-400 mb-8">Create ethereal wisps and flowing forms</p>

        {/* Setup */}
        <h2 className="text-2xl font-bold mb-4">🛠️ Setup Requirements</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {smokeSetup.map((row, i) => (
            <div key={i} className="p-4 border-b border-gray-700 last:border-0">
              <div className="flex flex-wrap gap-4 items-start">
                <div className="font-semibold text-blue-400 w-32">{row.item}</div>
                <div className="text-gray-400 flex-1">{row.options}</div>
              </div>
              <p className="text-xs text-green-400 mt-1">💡 {row.tip}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 w-36">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Flash Setup */}
        <h2 className="text-2xl font-bold mb-4">⚡ Flash Setup</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {flashSetup.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{item.element}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Post Processing */}
        <h2 className="text-2xl font-bold mb-4">💻 Post-Processing</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {postProcessing.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{item.step}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Tips & Safety */}
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Shooting Tips</h2>
            {shootingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Safety</h2>
            {safetyTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-red-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎨 Creative Ideas</h2>
            {creativeIdeas.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}