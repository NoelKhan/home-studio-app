'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function AstrophotographyPage() {
  const [target, setTarget] = useState('stars');

  const settings = {
    stars: {
      name: 'Star Trails',
      camera: { iso: '400-1600', aperture: 'f/2.8-f/4', shutter: '15-30s', mode: 'Manual' },
      equipment: ['Wide angle lens (14-24mm)', 'Sturdy tripod', 'Intervalometer', 'Extra batteries'],
      technique: 'Multiple exposures stacked in post',
      tips: ['Use manual focus on infinity', 'Shoot in RAW', 'Take 50-100+ images', 'Use Starry Landscape Stacker']
    },
    milkyway: {
      name: 'Milky Way',
      camera: { iso: '3200-6400', aperture: 'f/1.4-f/2.8', shutter: '15-25s', mode: 'Manual' },
      equipment: ['Fast wide lens (14-35mm)', 'Sturdy tripod', 'Red flashlight', 'Star tracker (optional)'],
      technique: 'Rule of 500: 500/focal length = max shutter speed',
      tips: ['Shoot during new moon', 'Check Milky Way visibility apps', 'Focus on bright star', 'Foreground at f/8 separately']
    },
    moon: {
      name: 'Moon Photography',
      camera: { iso: '100-400', aperture: 'f/5.6-f/11', shutter: '1/125-1/500s', mode: 'Manual' },
      equipment: ['Telephoto lens (200mm+)', 'Tripod', 'Remote shutter', 'Mirror lock-up'],
      technique: 'Moon is bright - treat like daylight exposure',
      tips: ['Shoot during crescent/gibbous phases', 'Use spot metering', 'Shoot early evening for detail', 'Stack multiple shots']
    },
    deepsky: {
      name: 'Deep Sky Objects',
      camera: { iso: '800-1600', aperture: 'f/2.8-f/4', shutter: '2-5 min each', mode: 'Bulb' },
      equipment: ['Star tracker mount', 'Telephoto lens', 'Intervalometer', 'Dew heater'],
      technique: 'Stack 20-50+ exposures for noise reduction',
      tips: ['Polar align tracker precisely', 'Take dark/flat/bias frames', 'Use DeepSkyStacker', 'Shoot 2-4 hour sessions']
    },
    timelapse: {
      name: 'Star Timelapse',
      camera: { iso: '1600-3200', aperture: 'f/2.8-f/4', shutter: '15-25s', mode: 'Manual' },
      equipment: ['Intervalometer', 'Large memory card', '2-3 batteries', 'Dew prevention'],
      technique: 'Shoot all night, 200-500+ frames',
      tips: ['1-2 second interval', 'Lock focus and WB', 'Protect from dew', 'Edit with LRTimelapse']
    }
  };

  const selected = settings[target as keyof typeof settings];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-black text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Astrophotography Guide 🌌</h1>
        <p className="text-gray-400 mb-8">Capture the night sky like a pro</p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-8">
          {Object.entries(settings).map(([key, val]) => (
            <button key={key} onClick={() => setTarget(key)} className={`px-4 py-3 rounded-lg text-sm ${target === key ? 'bg-purple-600' : 'bg-gray-800 hover:bg-gray-700'}`}>
              {val.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800/50 backdrop-blur rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4 text-purple-400">Camera Settings</h2>
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-gray-400">ISO:</span><span className="font-mono">{selected.camera.iso}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Aperture:</span><span className="font-mono">{selected.camera.aperture}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Shutter:</span><span className="font-mono">{selected.camera.shutter}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Mode:</span><span className="font-mono">{selected.camera.mode}</span></div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4 text-blue-400">Required Equipment</h2>
            <ul className="space-y-2">
              {selected.equipment.map((item, i) => (
                <li key={i} className="flex items-start"><span className="text-green-400 mr-2">✓</span>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-3">Technique</h2>
          <p className="text-lg mb-4">{selected.technique}</p>
          <h3 className="font-bold mb-2">Pro Tips:</h3>
          <ul className="space-y-2">
            {selected.tips.map((tip, i) => (
              <li key={i} className="flex items-start"><span className="text-yellow-400 mr-2">💡</span>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Planning Your Shoot</h2>
            <div className="space-y-3">
              <div><strong>Apps to Use:</strong><p className="text-sm text-gray-400">PhotoPills, Stellarium, Dark Sky Finder</p></div>
              <div><strong>Moon Phase:</strong><p className="text-sm text-gray-400">New moon best for Milky Way, any phase for moon shots</p></div>
              <div><strong>Weather:</strong><p className="text-sm text-gray-400">Clear skies, low humidity, minimal light pollution</p></div>
              <div><strong>Location:</strong><p className="text-sm text-gray-400">Bortle Class 3 or darker for best results</p></div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Post-Processing</h2>
            <div className="space-y-3">
              <div><strong>Stacking Software:</strong><p className="text-sm text-gray-400">DeepSkyStacker (free), Starry Landscape Stacker</p></div>
              <div><strong>Editing:</strong><p className="text-sm text-gray-400">Lightroom for color, contrast, clarity</p></div>
              <div><strong>Noise Reduction:</strong><p className="text-sm text-gray-400">Topaz DeNoise AI, or stack multiple exposures</p></div>
              <div><strong>Star Trails:</strong><p className="text-sm text-gray-400">StarStaX (free) for combining trail images</p></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
