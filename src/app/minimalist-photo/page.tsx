'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MinimalistPhotoPage() {
  const characteristics = [
    { char: 'Simplicity', desc: 'Reduce to essential elements only' },
    { char: 'Clean Lines', desc: 'Strong geometric shapes' },
    { char: 'Limited Palette', desc: 'Few colors, often muted' },
    { char: 'Negative Space', desc: 'Empty areas are intentional' },
    { char: 'Single Subject', desc: 'One clear focal point' },
    { char: 'Absence of Clutter', desc: 'Nothing unnecessary in frame' }
  ];

  const subjects = [
    { subject: 'Architecture', approach: 'Clean lines, geometric shapes', tip: 'Look for modern buildings' },
    { subject: 'Nature', approach: 'Single tree, lone flower', tip: 'Isolate from environment' },
    { subject: 'People', approach: 'Silhouettes, single figures', tip: 'Against simple backgrounds' },
    { subject: 'Still Life', approach: 'One object, plain surface', tip: 'Clean, uncluttered setup' },
    { subject: 'Abstract', approach: 'Shapes, textures, patterns', tip: 'Remove context' },
    { subject: 'Urban', approach: 'Street elements isolated', tip: 'Find order in chaos' }
  ];

  const colorApproaches = [
    { approach: 'Monochromatic', desc: 'Shades of one color', effect: 'Unified, calm' },
    { approach: 'Black & White', desc: 'Pure contrast', effect: 'Timeless, graphic' },
    { approach: 'High Key', desc: 'Predominantly white/light', effect: 'Airy, clean' },
    { approach: 'Low Key', desc: 'Predominantly dark', effect: 'Moody, dramatic' },
    { approach: 'Color Pop', desc: 'One color against neutral', effect: 'Striking, focused' }
  ];

  const compositionRules = [
    'Center subject for symmetry',
    'Rule of thirds for tension',
    'Use leading lines sparingly',
    'Frame with negative space',
    'Consider square crop',
    'Simplify, then simplify more'
  ];

  const cameraSettings = [
    { setting: 'Focal Length', value: 'Any - often moderate tele', reason: 'Isolate subjects' },
    { setting: 'Aperture', value: 'f/8+ for sharpness', reason: 'Clean details' },
    { setting: 'Exposure', value: 'Often bright/contrasty', reason: 'Clean, graphic feel' }
  ];

  const editingTips = [
    'Remove all distracting elements',
    'Simplify color palette',
    'Increase contrast often',
    'Consider B&W conversion',
    'Crop ruthlessly',
    'Clean up any imperfections',
    'Less saturation usually better',
    'High clarity for structure'
  ];

  const inspirations = [
    'Michael Kenna - long exposure landscapes',
    'Hiroshi Sugimoto - seascapes, theaters',
    'Fan Ho - Hong Kong street minimalism',
    'Hilla & Bernd Becher - industrial typology',
    'Noémie Goudal - surreal landscapes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">◻️ Minimalist Photography</h1>
        <p className="text-gray-400 mb-8">The art of visual simplicity</p>

        <h2 className="text-2xl font-bold mb-4">✨ Characteristics</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {characteristics.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-white">{c.char}</h3>
              <p className="text-sm text-gray-400">{c.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📸 Subjects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {subjects.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{s.subject}</h3>
              <p className="text-sm text-gray-400">{s.approach}</p>
              <p className="text-xs text-green-400 mt-1">💡 {s.tip}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎨 Color Approaches</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {colorApproaches.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.approach}</h3>
              <p className="text-sm text-gray-400">{c.desc}</p>
              <p className="text-xs text-yellow-400 mt-1">{c.effect}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.setting}:</span>
                <span className="text-gray-400 ml-1 text-xs">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📐 Composition</h2>
            {compositionRules.map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{c}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💻 Editing</h2>
            {editingTips.slice(0, 6).map((e, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{e}</div>)}
          </div>
          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">👤 Inspirations</h2>
            {inspirations.map((n, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-yellow-400">•</span>{n}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}