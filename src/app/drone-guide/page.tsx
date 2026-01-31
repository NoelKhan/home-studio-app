'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DroneGuidePage() {
  const legalBasics = [
    { rule: 'Registration', desc: 'Required for drones over 250g in most countries' },
    { rule: 'Line of Sight', desc: 'Must keep drone visible at all times' },
    { rule: 'Altitude Limit', desc: 'Usually 400ft / 120m maximum' },
    { rule: 'No-Fly Zones', desc: 'Airports, military, government buildings, crowds' },
    { rule: 'Privacy', desc: 'Don\'t photograph people without consent' },
    { rule: 'Commercial Use', desc: 'May require additional license/certification' }
  ];

  const shotTypes = [
    { shot: 'Reveal', desc: 'Start close to obstacle, rise to reveal landscape', movement: 'Up and forward' },
    { shot: 'Orbit', desc: 'Circle around subject keeping it centered', movement: 'Circular strafe' },
    { shot: 'Top-Down', desc: 'Bird\'s eye view straight down', movement: 'Hover or slow forward' },
    { shot: 'Flyover', desc: 'Fly over landscape from above', movement: 'Forward at consistent altitude' },
    { shot: 'Pull Back', desc: 'Start close, pull away revealing context', movement: 'Backward and up' },
    { shot: 'Tracking', desc: 'Follow moving subject', movement: 'Match subject speed' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual', reason: 'Consistent exposure across shots' },
    { setting: 'Shutter', value: '1/120 for 60fps, 1/60 for 30fps', reason: '180° rule for smooth video' },
    { setting: 'ISO', value: '100-400', reason: 'Minimize noise' },
    { setting: 'ND Filter', value: 'Essential for daytime', reason: 'Maintain proper shutter speed' },
    { setting: 'White Balance', value: 'Manual/Preset', reason: 'Consistent color' },
    { setting: 'Format', value: 'D-Log or RAW if available', reason: 'Maximum post flexibility' }
  ];

  const ndFilterGuide = [
    { condition: 'Sunrise/Sunset', nd: 'ND4-8', stops: '2-3 stops' },
    { condition: 'Cloudy Day', nd: 'ND8-16', stops: '3-4 stops' },
    { condition: 'Sunny Day', nd: 'ND16-32', stops: '4-5 stops' },
    { condition: 'Bright Midday', nd: 'ND32-64', stops: '5-6 stops' },
    { condition: 'Snow/Beach', nd: 'ND64+', stops: '6+ stops' }
  ];

  const compositionTips = [
    'Use natural leading lines (roads, rivers, coastlines)',
    'Include foreground interest even from above',
    'Rule of thirds applies from air too',
    'Look for patterns, geometry, repetition',
    'Shoot golden hour for best light and shadows',
    'Shadows are your friend - they add dimension',
    'Change altitude to find best composition',
    'Include scale reference (people, cars, buildings)'
  ];

  const flightTips = [
    'Check weather: wind under 15mph ideal',
    'Scout location on ground first',
    'Fly smoothly - no jerky movements',
    'Plan your shots before taking off',
    'Check battery and return before low',
    'Multiple batteries extend shoot time',
    'Start high, descend for reveals',
    'Record more than you think you need'
  ];

  const beginnerDrones = [
    { model: 'DJI Mini 4 Pro', weight: '<249g', camera: '4K/60, 1/1.3" sensor', price: '$759' },
    { model: 'DJI Air 3', weight: '720g', camera: '4K/60, dual camera', price: '$1099' },
    { model: 'DJI Mini 3', weight: '<249g', camera: '4K/30, 1/1.3" sensor', price: '$469' },
    { model: 'DJI Mavic 3', weight: '895g', camera: '5.1K, 4/3" sensor', price: '$2049' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚁 Drone Photography Guide</h1>
        <p className="text-gray-400 mb-8">Capture stunning aerial perspectives</p>

        {/* Legal Basics */}
        <div className="bg-yellow-900/30 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-yellow-400">⚖️ Legal Requirements (Check Your Country)</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {legalBasics.map((item, i) => (
              <div key={i}>
                <h3 className="font-semibold text-yellow-400">{item.rule}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shot Types */}
        <h2 className="text-2xl font-bold mb-4">🎬 Essential Shots</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {shotTypes.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400 mb-1">{item.shot}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-green-400">Movement: {item.movement}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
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

        {/* ND Filter Guide */}
        <h2 className="text-2xl font-bold mb-4">🔘 ND Filter Guide</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <table className="w-full text-sm">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-2 text-left">Condition</th>
                <th className="px-4 py-2">ND Filter</th>
                <th className="px-4 py-2">Light Reduction</th>
              </tr>
            </thead>
            <tbody>
              {ndFilterGuide.map((row, i) => (
                <tr key={i} className="border-t border-gray-700">
                  <td className="px-4 py-2">{row.condition}</td>
                  <td className="px-4 py-2 text-center text-blue-400">{row.nd}</td>
                  <td className="px-4 py-2 text-center text-gray-400">{row.stops}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tips */}
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📐 Composition Tips</h2>
            {compositionTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-blue-400">•</span>
                {tip}
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🚁 Flight Tips</h2>
            {flightTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-green-400">•</span>
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Beginner Drones */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💰 Recommended Drones</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {beginnerDrones.map((drone, i) => (
              <div key={i} className="bg-gray-800 rounded-lg p-4">
                <h3 className="font-semibold text-purple-400">{drone.model}</h3>
                <p className="text-sm text-gray-400">{drone.weight}</p>
                <p className="text-xs text-blue-400">{drone.camera}</p>
                <p className="text-sm text-green-400 mt-1">{drone.price}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}