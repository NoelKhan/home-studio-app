'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PanoramaPage() {
  const panoramaTypes = [
    { type: 'Single Row', desc: 'Horizontal sweep, most common', overlap: '30-50%', shots: '3-12', use: 'Landscapes, cityscapes' },
    { type: 'Multi-Row', desc: 'Grid pattern for large scenes', overlap: '30% each way', shots: '12-100+', use: 'Very wide + tall scenes' },
    { type: 'Vertorama', desc: 'Vertical panorama', overlap: '30-50%', shots: '3-8', use: 'Tall buildings, waterfalls' },
    { type: '360° Spherical', desc: 'Full sphere coverage', overlap: '30% all directions', shots: '20-50+', use: 'VR, virtual tours' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual (essential)', reason: 'Consistent exposure across all frames' },
    { setting: 'Aperture', value: 'f/8 - f/11', reason: 'Deep DOF, sharp throughout' },
    { setting: 'Shutter', value: 'Fixed for scene', reason: 'Set for brightest area' },
    { setting: 'ISO', value: 'Fixed', reason: 'Consistent noise levels' },
    { setting: 'White Balance', value: 'Fixed (not Auto)', reason: 'Consistent color across frames' },
    { setting: 'Focus', value: 'Manual, fixed', reason: 'No focus shifts between frames' }
  ];

  const shootingTips = [
    'Use tripod with pano head for precision',
    'Rotate around lens nodal point to avoid parallax',
    'Shoot vertical frames for more resolution',
    'Overlap 30-50% between each frame',
    'Start and end with extra frames as safety',
    'Avoid moving subjects crossing frame boundaries',
    'Shoot left-to-right OR right-to-left consistently',
    'Lock exposure on middle brightness area'
  ];

  const stitchingSoftware = [
    { name: 'Lightroom', type: 'Built-in', quality: 'Good', ease: 'Easy' },
    { name: 'Photoshop', type: 'Photomerge', quality: 'Great', ease: 'Medium' },
    { name: 'PTGui', type: 'Dedicated', quality: 'Excellent', ease: 'Advanced' },
    { name: 'Hugin', type: 'Free/Open', quality: 'Great', ease: 'Advanced' },
    { name: 'Microsoft ICE', type: 'Free', quality: 'Good', ease: 'Easy' }
  ];

  const commonProblems = [
    { problem: 'Ghosting/Doubles', cause: 'Moving subjects', fix: 'Clone out or mask in post' },
    { problem: 'Exposure Bands', cause: 'Auto exposure', fix: 'Use full manual mode' },
    { problem: 'Parallax Error', cause: 'Wrong rotation point', fix: 'Rotate around nodal point' },
    { problem: 'Vignetting', cause: 'Lens edges dark', fix: 'Use lens corrections before stitch' },
    { problem: 'Color Shifts', cause: 'Auto white balance', fix: 'Fix WB, use manual' }
  ];

  const gearNeeded = [
    'Tripod with level bubble',
    'Panoramic head (optional but recommended)',
    'Wide to normal lens (24-50mm)',
    'Remote shutter release',
    'Level app on phone for quick check'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌄 Panorama Photography</h1>
        <p className="text-gray-400 mb-8">Capture ultra-wide scenes by stitching multiple images</p>

        <h2 className="text-2xl font-bold mb-4">📊 Panorama Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {panoramaTypes.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{t.type}</h3>
              <p className="text-sm text-gray-400">{t.desc}</p>
              <div className="flex gap-4 mt-2 text-xs">
                <span className="text-green-400">Overlap: {t.overlap}</span>
                <span className="text-yellow-400">Shots: {t.shots}</span>
              </div>
              <p className="text-xs text-purple-400 mt-1">Best for: {t.use}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 w-40">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">💻 Stitching Software</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {stitchingSoftware.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.name}</h3>
              <p className="text-sm text-gray-400">{s.type}</p>
              <div className="flex gap-4 text-xs mt-2">
                <span className="text-green-400">Quality: {s.quality}</span>
                <span className="text-yellow-400">Ease: {s.ease}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Shooting Tips</h2>
            {shootingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎒 Gear Needed</h2>
            {gearNeeded.map((g, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{g}</div>)}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Common Problems & Fixes</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {commonProblems.map((p, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <h3 className="font-semibold text-red-400">{p.problem}</h3>
                <p className="text-xs text-gray-400">Cause: {p.cause}</p>
                <p className="text-xs text-green-400">Fix: {p.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}