'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ReflectionPoolPage() {
  const reflectionTypes = [
    { type: 'Still Water', quality: 'Mirror perfect', conditions: 'No wind, calm lakes/ponds', tip: 'Early morning best' },
    { type: 'Puddles', quality: 'Urban mirror', conditions: 'After rain', tip: 'Get low, shoot upward' },
    { type: 'Wet Surfaces', quality: 'Partial reflection', conditions: 'Rain, hosed down', tip: 'City streets at night' },
    { type: 'Glass/Windows', quality: 'Layered', conditions: 'Day or night', tip: 'Control angle for transparency' },
    { type: 'Metal/Chrome', quality: 'Distorted', conditions: 'Any', tip: 'Curved surfaces = fun distortion' },
    { type: 'Eyes', quality: 'Tiny catchlights', conditions: 'Macro/close-up', tip: 'Reveal environment in iris' }
  ];

  const cameraSettings = [
    { setting: 'Position', value: 'Low angle, close to surface', reason: 'Maximize reflection size' },
    { setting: 'Aperture', value: 'f/8-16', reason: 'Both subject and reflection sharp' },
    { setting: 'Focus', value: 'On reflection or subject', reason: 'Choose your emphasis' },
    { setting: 'Polarizer', value: 'Rotate to control', reason: 'Reduce or enhance reflection' }
  ];

  const compositions = [
    { comp: 'Symmetry', desc: 'Center horizon, perfect mirror', effect: 'Powerful, balanced' },
    { comp: 'Subject Dominant', desc: 'Reflection as accent', effect: 'Traditional with twist' },
    { comp: 'Reflection Dominant', desc: 'Show only reflection', effect: 'Abstract, intriguing' },
    { comp: 'Broken Reflection', desc: 'Ripples distort image', effect: 'Artistic, painterly' },
    { comp: 'Partial Reflection', desc: 'Subject enters water', effect: 'Dynamic, connected' }
  ];

  const locations = [
    'Lakes and ponds - early morning calm',
    'Infinity pools - architectural shots',
    'Rain puddles - urban environments',
    'Rivers - with long exposure for smooth',
    'Tidal pools - beach scenes',
    'Flooded areas - surreal landscapes',
    'Building lobbies - polished floors',
    'Car hoods - creative portraits'
  ];

  const creativeIdeas = [
    'Flip image upside down in post',
    'Focus only on reflection, blur reality',
    'Portrait with reflection showing different emotion',
    'Add drops to still water for ripple effect',
    'Night city lights in puddles',
    'Silhouette against water reflection',
    'Include person touching water surface',
    'Reflections in sunglasses'
  ];

  const technicalTips = [
    'Lower angle = larger reflection',
    'Polarizing filter controls reflection intensity',
    'Focus on subject OR reflection - rarely both',
    'Wind creates ripples - use or avoid intentionally',
    'Golden hour light reflects beautifully',
    'Expose for highlights, recover shadows',
    'Try both horizontal and vertical framings',
    'Include foreground elements in water'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🪞 Reflection Photography</h1>
        <p className="text-gray-400 mb-8">Create symmetry and depth with reflective surfaces</p>

        <h2 className="text-2xl font-bold mb-4">🌊 Reflection Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {reflectionTypes.map((r, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{r.type}</h3>
              <p className="text-sm text-yellow-400">Quality: {r.quality}</p>
              <p className="text-sm text-gray-400">{r.conditions}</p>
              <p className="text-xs text-green-400 mt-1">💡 {r.tip}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🖼️ Composition Approaches</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {compositions.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.comp}</h3>
              <p className="text-sm text-gray-400">{c.desc}</p>
              <p className="text-xs text-green-400 mt-1">Effect: {c.effect}</p>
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
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📍 Best Locations</h2>
            {locations.map((l, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{l}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Creative Ideas</h2>
            {creativeIdeas.map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{c}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔧 Technical Tips</h2>
            {technicalTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}