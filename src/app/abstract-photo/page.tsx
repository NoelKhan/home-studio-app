'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AbstractPhotoPage() {
  const techniques = [
    { technique: 'Intentional Camera Movement', desc: 'Move camera during exposure', effect: 'Painterly streaks', shutter: '1/4 - 2 sec' },
    { technique: 'Multiple Exposure', desc: 'Layer images in-camera', effect: 'Ghostly overlays', shutter: 'Varies' },
    { technique: 'Extreme Close-up', desc: 'Crop out context', effect: 'Unrecognizable forms', shutter: 'Normal' },
    { technique: 'Reflection/Refraction', desc: 'Through glass, water, prisms', effect: 'Distorted reality', shutter: 'Normal' },
    { technique: 'Zoom Burst', desc: 'Zoom during exposure', effect: 'Radial blur', shutter: '1/4 - 1 sec' },
    { technique: 'Light Painting', desc: 'Draw with light sources', effect: 'Floating light forms', shutter: '10-30 sec' }
  ];

  const subjectIdeas = [
    { subject: 'Architecture', approach: 'Lines, patterns, curves', tip: 'Look up, look down, unusual angles' },
    { subject: 'Nature', approach: 'Textures, patterns, macro', tip: 'Bark, leaves, water, sand' },
    { subject: 'Urban Details', approach: 'Rust, paint, signage', tip: 'Decay and weathering' },
    { subject: 'Reflections', approach: 'Puddles, glass, metal', tip: 'Distorted cityscapes' },
    { subject: 'Light Sources', approach: 'Bokeh, flare, glow', tip: 'Shoot into light' },
    { subject: 'Everyday Objects', approach: 'Unusual perspective', tip: 'Make familiar unfamiliar' }
  ];

  const icmMovements = [
    { movement: 'Horizontal Sweep', effect: 'Streaky lines', best: 'Trees, buildings' },
    { movement: 'Vertical Sweep', effect: 'Stretched forms', best: 'Forests, grass' },
    { movement: 'Rotation', effect: 'Spiral blur', best: 'Single subjects' },
    { movement: 'Shake/Jitter', effect: 'Chaotic texture', best: 'Lights, colors' },
    { movement: 'Zoom + Pan', effect: 'Complex blur', best: 'Abstract scenes' }
  ];

  const compositionTips = [
    'Remove recognizable elements',
    'Focus on color, shape, line, texture',
    'Break traditional composition rules',
    'Embrace negative space',
    'Look for patterns and repetition',
    'Use unusual angles and perspectives',
    'Experiment with extreme crop',
    'Let go of literal representation'
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual or Shutter Priority', reason: 'Control blur amount' },
    { setting: 'Aperture', value: 'Varies by technique', reason: 'Depth of field control' },
    { setting: 'Shutter', value: 'See technique guide', reason: 'Key to motion effects' },
    { setting: 'ISO', value: 'Low (100-400)', reason: 'Allow longer exposures' },
    { setting: 'Focus', value: 'Manual or intentionally soft', reason: 'Sharp not always needed' }
  ];

  const postTips = [
    'Increase contrast for punch',
    'Experiment with B&W conversion',
    'Try extreme color grading',
    'Use selective color',
    'Crop to strengthen composition',
    'Don\'t over-explain your work'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Abstract Photography</h1>
        <p className="text-gray-400 mb-8">Break free from literal representation</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{t.technique}</h3>
              <p className="text-sm text-gray-400">{t.desc}</p>
              <p className="text-sm text-blue-400">Effect: {t.effect}</p>
              <p className="text-xs text-green-400 mt-1">Shutter: {t.shutter}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🌀 ICM Movements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {icmMovements.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{m.movement}</h3>
              <p className="text-sm text-gray-400">Effect: {m.effect}</p>
              <p className="text-xs text-green-400">Best for: {m.best}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📸 Subject Ideas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {subjectIdeas.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{s.subject}</h3>
              <p className="text-sm text-gray-400">{s.approach}</p>
              <p className="text-xs text-green-400 mt-1">💡 {s.tip}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🖼️ Composition</h2>
            {compositionTips.map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{c}</div>)}
          </div>
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.setting}:</span>
                <span className="text-gray-400 ml-2">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💻 Post-Processing</h2>
            {postTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}