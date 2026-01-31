'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ReflectionsPage() {
  const reflectionTypes = [
    { type: 'Water Reflections', locations: 'Lakes, puddles, wet streets', tips: 'Calm water best, golden hour, get low angle' },
    { type: 'Window Reflections', locations: 'Store fronts, office buildings', tips: 'Angle camera to capture both inside and reflection' },
    { type: 'Mirror Reflections', locations: 'Bathrooms, dressing rooms, props', tips: 'Creative portraits, conceptual shots' },
    { type: 'Metal Reflections', locations: 'Cars, chrome, kitchen items', tips: 'Distorted reflections add interest' },
    { type: 'Glass Buildings', locations: 'Modern architecture, skyscrapers', tips: 'Look for clouds, other buildings reflected' },
    { type: 'Eye Reflections', locations: 'Portraits, macro', tips: 'Catch light shows environment, very detailed' }
  ];

  const techniques = [
    { technique: 'Symmetry', desc: 'Center horizon, perfect mirror image', setting: 'Level camera, calm water' },
    { technique: 'Leading Lines', desc: 'Reflection creates path into image', setting: 'Piers, roads after rain' },
    { technique: 'Partial Reflection', desc: 'Only part of subject reflected', setting: 'Puddles, broken mirrors' },
    { technique: 'Flip in Post', desc: 'Turn image upside down for surreal effect', setting: 'Strong reflections' },
    { technique: 'Long Exposure', desc: 'Smooth water, blur movement', setting: 'ND filter, tripod, 1-30 seconds' }
  ];

  const cameraSettings = [
    { setting: 'Aperture', value: 'f/8-11', reason: 'Sharp throughout for symmetry shots' },
    { setting: 'Focus Point', value: 'On main subject, not reflection', reason: 'Reflection will be softer (natural)' },
    { setting: 'Polarizer', value: 'Rotate to control', reason: 'Reduce or enhance reflections' },
    { setting: 'Angle', value: 'Low to water/surface', reason: 'More reflection visible at low angles' },
    { setting: 'Time', value: 'Golden hour, blue hour', reason: 'Best colors, calm wind often' }
  ];

  const findReflections = [
    'After rain - sidewalks, streets, puddles everywhere',
    'Calm mornings - lakes and ponds most still at dawn',
    'Tide pools - beach photography with mini reflections',
    'Flooded areas - dramatic landscape opportunities',
    'Indoor pools - architectural reflections',
    'Black glass/acrylic - DIY studio reflection surface'
  ];

  const commonMistakes = [
    { mistake: 'Horizon not centered for symmetry', fix: 'Use grid lines, level in post' },
    { mistake: 'Wind ripples breaking reflection', fix: 'Wait for calm, shoot early morning' },
    { mistake: 'Polarizer removing wanted reflection', fix: 'Rotate filter to find sweet spot' },
    { mistake: 'Reflection too dark', fix: 'Expose for highlights, recover shadows' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🪞 Reflection Photography</h1>
        <p className="text-gray-400 mb-8">Create stunning mirror images and symmetry</p>

        {/* Reflection Types */}
        <h2 className="text-2xl font-bold mb-4">🌊 Types of Reflections</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {reflectionTypes.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400 mb-2">{item.type}</h3>
              <p className="text-sm text-gray-400 mb-1">📍 {item.locations}</p>
              <p className="text-sm text-green-400">💡 {item.tips}</p>
            </div>
          ))}
        </div>

        {/* Techniques */}
        <h2 className="text-2xl font-bold mb-4">📸 Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {techniques.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-1">{item.technique}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-blue-400">{item.setting}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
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

        {/* Find Reflections */}
        <h2 className="text-2xl font-bold mb-4">🔍 Where to Find Reflections</h2>
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="grid sm:grid-cols-2 gap-3">
            {findReflections.map((item, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-blue-400">•</span>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Mistakes */}
        <div className="bg-gradient-to-r from-red-900/30 to-blue-900/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Common Mistakes</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {commonMistakes.map((item, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <p className="text-red-400 text-sm mb-1">❌ {item.mistake}</p>
                <p className="text-green-400 text-sm">✓ {item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}