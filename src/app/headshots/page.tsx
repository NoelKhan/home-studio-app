'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HeadshotsPage() {
  const headshotTypes = [
    { type: 'Corporate/LinkedIn', desc: 'Professional, clean, trustworthy', bg: 'Solid gray/blue', attire: 'Business professional' },
    { type: 'Actor/Model', desc: 'Personality, range of expressions', bg: 'White or simple', attire: 'Varies by character' },
    { type: 'Author/Speaker', desc: 'Approachable, authoritative', bg: 'Contextual or solid', attire: 'Smart casual' },
    { type: 'Real Estate', desc: 'Friendly, trustworthy, local', bg: 'Outdoor or neutral', attire: 'Business casual' },
    { type: 'Creative', desc: 'Unique, memorable, on-brand', bg: 'Anything goes', attire: 'Express personality' }
  ];

  const lightingSetups = [
    { setup: 'Rembrandt', desc: 'Key 45° high, triangle on cheek', mood: 'Classic, dramatic, artistic' },
    { setup: 'Loop', desc: 'Key 30-45°, small shadow under nose', mood: 'Standard portrait, flattering' },
    { setup: 'Butterfly', desc: 'Key directly above camera', mood: 'Glamour, beauty, symmetrical' },
    { setup: 'Clamshell', desc: 'Key above + fill below face', mood: 'Beauty, even, minimal shadow' },
    { setup: 'Broad', desc: 'Light on side facing camera', mood: 'Slimming for narrow faces' },
    { setup: 'Short', desc: 'Light on side away from camera', mood: 'Slimming for wider faces' }
  ];

  const cameraSettings = [
    { setting: 'Focal Length', value: '85-135mm (full frame) / 50-85mm (APS-C)', reason: 'Flattering compression, no distortion' },
    { setting: 'Aperture', value: 'f/2.8 - f/5.6', reason: 'Eyes sharp, soft background' },
    { setting: 'Shutter', value: '1/125 - 1/200', reason: 'Flash sync, eliminate shake' },
    { setting: 'ISO', value: '100', reason: 'Maximum quality' },
    { setting: 'Focus', value: 'Single point on near eye', reason: 'Eyes are critical' }
  ];

  const posing = [
    { tip: 'Turn body 45°', effect: 'Slimming, adds dimension' },
    { tip: 'Chin forward and down', effect: 'Defines jawline, removes double chin' },
    { tip: 'Lean slightly forward', effect: 'Engaging, confident posture' },
    { tip: 'Shoulders back', effect: 'Confident, professional appearance' },
    { tip: 'Eyes to light', effect: 'Catch light in eyes, sparkle' },
    { tip: 'Slight head tilt', effect: 'Approachable (toward camera), powerful (away)' }
  ];

  const expressions = [
    'Genuine smile - think of something funny',
    'Slight smile - lips together, eyes engaged',
    'Serious/thoughtful - no smile, confident gaze',
    'Approachable - soft eyes, slight smile',
    'Squinch - slight squint, more confident',
    'Laugh - genuine moment, candidmid-laugh'
  ];

  const retouchingChecklist = [
    'Remove temporary blemishes (pimples, scratches)',
    'Reduce (don\'t eliminate) under-eye circles',
    'Even skin tone, reduce redness',
    'Whiten teeth slightly if visible',
    'Brighten catch lights in eyes',
    'Clean up stray hairs',
    'Keep skin texture natural',
    'Don\'t over-smooth or over-sharpen'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤 Professional Headshots</h1>
        <p className="text-gray-400 mb-8">Create polished professional portraits</p>

        {/* Headshot Types */}
        <h2 className="text-2xl font-bold mb-4">🎯 Headshot Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {headshotTypes.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400 mb-2">{item.type}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs"><span className="text-gray-500">BG:</span> {item.bg}</p>
              <p className="text-xs"><span className="text-gray-500">Attire:</span> {item.attire}</p>
            </div>
          ))}
        </div>

        {/* Lighting */}
        <h2 className="text-2xl font-bold mb-4">💡 Lighting Patterns</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {lightingSetups.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400 mb-1">{item.setup}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-green-400">Mood: {item.mood}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 flex-1">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Posing */}
        <h2 className="text-2xl font-bold mb-4">🎭 Posing Tips</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {posing.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{item.tip}</h3>
              <p className="text-sm text-gray-400">{item.effect}</p>
            </div>
          ))}
        </div>

        {/* Expressions */}
        <h2 className="text-2xl font-bold mb-4">😊 Expression Guide</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {expressions.map((exp, i) => (
            <div key={i} className="bg-gray-800 rounded-lg p-3 text-sm">{exp}</div>
          ))}
        </div>

        {/* Retouching */}
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">🖌️ Retouching Checklist</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {retouchingChecklist.map((item, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-purple-400">✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}