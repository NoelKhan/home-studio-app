'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HDRGuidePage() {
  const bracketSettings = [
    { stops: '±1 EV', shots: 3, use: 'Slight dynamic range boost', scene: 'Mild contrast scenes' },
    { stops: '±2 EV', shots: 3, use: 'Standard HDR', scene: 'Most outdoor scenes' },
    { stops: '±2 EV', shots: 5, use: 'Better tonal range', scene: 'High contrast' },
    { stops: '±3 EV', shots: 5, use: 'Extreme range', scene: 'Interiors with windows' },
    { stops: '±2 EV', shots: 7, use: 'Maximum detail', scene: 'Extreme conditions' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Aperture Priority or Manual', reason: 'Keep DOF consistent' },
    { setting: 'Aperture', value: 'Fixed (f/8-11)', reason: 'Same DOF across all brackets' },
    { setting: 'ISO', value: 'Fixed, lowest', reason: 'Minimize noise' },
    { setting: 'Bracketing', value: 'AEB enabled', reason: 'Auto exposure bracketing' },
    { setting: 'Drive Mode', value: 'Continuous', reason: 'Rapid succession shots' },
    { setting: 'Focus', value: 'Manual, fixed', reason: 'No focus shifts' }
  ];

  const hdrSoftware = [
    { name: 'Lightroom', type: 'Photo Merge > HDR', style: 'Natural', notes: 'Quick, good quality' },
    { name: 'Photoshop', type: 'HDR Pro', style: 'Flexible', notes: 'More control' },
    { name: 'Aurora HDR', type: 'Dedicated HDR', style: 'Creative', notes: 'AI-powered looks' },
    { name: 'Photomatix', type: 'Dedicated HDR', style: 'All styles', notes: 'Industry standard' },
    { name: 'SNS-HDR', type: 'Dedicated', style: 'Natural', notes: 'Realistic results' }
  ];

  const toneMapping = [
    { style: 'Natural/Realistic', desc: 'Mimics human eye perception', use: 'Real estate, landscape' },
    { style: 'Painterly', desc: 'Artistic, enhanced colors', use: 'Creative, fine art' },
    { style: 'Grunge/Gritty', desc: 'Heavy detail, dark mood', use: 'Urban, industrial' },
    { style: 'Surreal', desc: 'Over-processed look', use: 'Artistic effect (use sparingly)' }
  ];

  const bestSubjects = [
    'Interior rooms with bright windows',
    'Sunset/sunrise with foreground',
    'Architecture with sky',
    'Landscapes with bright sky and dark foreground',
    'Night cityscapes',
    'Backlit subjects'
  ];

  const avoidFor = [
    'Moving subjects (ghosting)',
    'Portraits (skin looks unnatural)',
    'Already balanced scenes',
    'When you want natural look quickly'
  ];

  const tips = [
    'Use tripod for sharpest results',
    'Handheld works with modern software',
    'Shoot RAW for maximum data',
    'Check histogram of each bracket',
    'Darkest frame should have highlight detail',
    'Brightest frame should have shadow detail',
    'Less is more - subtle HDR looks best',
    'Avoid halos around edges'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 HDR Photography</h1>
        <p className="text-gray-400 mb-8">Capture full dynamic range by merging multiple exposures</p>

        <h2 className="text-2xl font-bold mb-4">📊 Bracket Settings Guide</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-5 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Stops</div><div>Shots</div><div>Use</div><div>Best For</div><div></div>
          </div>
          {bracketSettings.map((b, i) => (
            <div key={i} className="grid grid-cols-5 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-blue-400">{b.stops}</div>
              <div className="text-yellow-400">{b.shots}</div>
              <div className="text-gray-400">{b.use}</div>
              <div className="text-green-400">{b.scene}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 w-48">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎨 Tone Mapping Styles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {toneMapping.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{t.style}</h3>
              <p className="text-sm text-gray-400">{t.desc}</p>
              <p className="text-xs text-green-400 mt-2">Use: {t.use}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">💻 HDR Software</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {hdrSoftware.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{s.name}</h3>
              <p className="text-sm text-yellow-400">{s.type}</p>
              <p className="text-xs text-gray-400">{s.notes}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✅ Best Subjects</h2>
            {bestSubjects.map((s, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{s}</div>)}
          </div>
          <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">❌ Avoid For</h2>
            {avoidFor.map((a, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-red-400">•</span>{a}</div>)}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
            {tips.slice(0, 5).map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}