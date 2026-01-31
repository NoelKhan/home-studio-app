'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InfraredPage() {
  const methods = [
    { method: 'IR Filter on Normal Camera', cost: '$50-150', difficulty: 'Medium', quality: 'Good', notes: 'Very long exposures (30sec+), tripod required' },
    { method: 'Converted IR Camera', cost: '$300-800 conversion', difficulty: 'Easy', quality: 'Excellent', notes: 'Normal exposures, dedicated camera' },
    { method: 'Full Spectrum Conversion', cost: '$300-500', difficulty: 'Medium', quality: 'Excellent', notes: 'Versatile, use different filters' }
  ];

  const irFilters = [
    { filter: '720nm', effect: 'False color, white foliage', post: 'Channel swap for blue skies', popularity: 'Most popular' },
    { filter: '850nm', effect: 'Near B&W, deep contrast', post: 'Minimal, mostly B&W', popularity: 'Classic IR look' },
    { filter: '590nm', effect: 'Golden/orange tones, mixed', post: 'Rich autumn-like colors', popularity: 'Creative color' },
    { filter: '665nm', effect: 'Balance of color and contrast', post: 'Good color potential', popularity: 'Versatile' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual', reason: 'Metering unreliable with IR' },
    { setting: 'Aperture', value: 'f/8 - f/11', reason: 'Avoid hotspots, good sharpness' },
    { setting: 'Shutter (filter)', value: '30-120+ seconds', reason: 'IR filter blocks most light' },
    { setting: 'Shutter (converted)', value: 'Normal', reason: 'No filter blocking light' },
    { setting: 'ISO', value: '100-400', reason: 'Keep noise low' },
    { setting: 'Focus', value: 'Manual, adjust for IR', reason: 'IR focuses differently than visible' },
    { setting: 'White Balance', value: 'Custom on grass', reason: 'Start point for post-processing' }
  ];

  const bestSubjects = [
    { subject: 'Foliage/Trees', why: 'Leaves reflect IR strongly, appear white/bright', season: 'Spring/Summer best' },
    { subject: 'Landscapes', why: 'Dramatic skies, glowing vegetation', season: 'Clear sunny days' },
    { subject: 'Architecture', why: 'Strong contrast, surreal mood', season: 'Anytime' },
    { subject: 'Portraits', why: 'Smooth skin, unique eyes', season: 'Controlled lighting' },
    { subject: 'Water', why: 'Dark/black, great contrast with white foliage', season: 'Anytime' }
  ];

  const postProcessingSteps = [
    { step: 1, action: 'Set custom white balance using foliage' },
    { step: 2, action: 'Channel swap: swap Red and Blue channels' },
    { step: 3, action: 'Adjust hue/saturation for desired colors' },
    { step: 4, action: 'Increase contrast, adjust levels' },
    { step: 5, action: 'Convert to B&W if preferred' },
    { step: 6, action: 'Adjust local contrast for pop' }
  ];

  const hotspotInfo = [
    'Hotspot: bright center spot caused by lens coatings',
    'Worse at wide apertures, better at f/8+',
    'Some lenses are IR "friendly" - research yours',
    'Nikkor, Canon L series generally good',
    'Wide angles often have more hotspot issues'
  ];

  const tips = [
    'Sunny days with blue sky = best results',
    'Clouds appear dramatic and well-defined',
    'Living foliage reflects more IR than dead',
    'Compose and focus before adding filter',
    'Bracket exposures - IR metering unpredictable',
    'RAW essential for white balance flexibility',
    'Convert an older camera you don\'t use'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔴 Infrared Photography</h1>
        <p className="text-gray-400 mb-8">See the invisible light spectrum</p>

        {/* Methods */}
        <h2 className="text-2xl font-bold mb-4">📸 Getting Started Methods</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {methods.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-red-400 mb-2">{m.method}</h3>
              <p className="text-sm text-green-400">Cost: {m.cost}</p>
              <p className="text-sm text-yellow-400">Difficulty: {m.difficulty}</p>
              <p className="text-sm text-blue-400">Quality: {m.quality}</p>
              <p className="text-xs text-gray-400 mt-2">{m.notes}</p>
            </div>
          ))}
        </div>

        {/* IR Filters */}
        <h2 className="text-2xl font-bold mb-4">🔘 IR Filter Types</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {irFilters.map((f, i) => (
            <div key={i} className="p-4 border-b border-gray-700 last:border-0">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="font-semibold text-red-400 w-20">{f.filter}</div>
                <div className="text-gray-400 flex-1">{f.effect}</div>
                <div className="text-purple-400 text-sm">{f.popularity}</div>
              </div>
              <p className="text-xs text-blue-400 mt-1">Post: {f.post}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-32">{row.setting}</div>
              <div className="text-green-400 w-40">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Best Subjects */}
        <h2 className="text-2xl font-bold mb-4">🎯 Best Subjects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {bestSubjects.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{s.subject}</h3>
              <p className="text-sm text-gray-400">{s.why}</p>
              <p className="text-xs text-blue-400">Best: {s.season}</p>
            </div>
          ))}
        </div>

        {/* Post Processing */}
        <h2 className="text-2xl font-bold mb-4">💻 Post-Processing</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {postProcessingSteps.map((s) => (
            <div key={s.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[200px]">
              <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center font-bold text-sm mb-2">{s.step}</div>
              <p className="text-sm">{s.action}</p>
            </div>
          ))}
        </div>

        {/* Hotspot & Tips */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Hotspot Issues</h2>
            {hotspotInfo.map((h, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-red-400">•</span>{h}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}