'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TexturesPage() {
  const textureTypes = [
    { type: 'Organic', examples: 'Wood grain, bark, leaves, skin, fur', tips: 'Side lighting reveals depth' },
    { type: 'Mineral', examples: 'Stone, rock, sand, crystals, rust', tips: 'Macro lens shows detail' },
    { type: 'Fabric', examples: 'Linen, wool, silk, leather, lace', tips: 'Soft light prevents harsh shadows' },
    { type: 'Architectural', examples: 'Brick, concrete, tiles, peeling paint', tips: 'Strong angles add drama' },
    { type: 'Food', examples: 'Bread crust, citrus peel, honeycomb', tips: 'Backlight shows translucency' },
    { type: 'Abstract', examples: 'Patterns, repetition, close-ups', tips: 'Fill frame completely' }
  ];

  const lightingForTexture = [
    { light: 'Side Lighting (Raking)', angle: '10-45° from surface', effect: 'Maximum texture reveal, deep shadows', best: 'Stone, wood, fabric wrinkles' },
    { light: 'Front Lighting', angle: 'Camera axis', effect: 'Flattens texture, shows color', best: 'Smooth surfaces, color focus' },
    { light: 'Backlighting', angle: 'Behind subject', effect: 'Shows translucency, rim detail', best: 'Leaves, fabric, food' },
    { light: 'Diffused Light', angle: 'Any, through diffuser', effect: 'Soft shadows, less texture pop', best: 'Skin, delicate subjects' }
  ];

  const cameraSettings = [
    { setting: 'Aperture', value: 'f/8-f/16', reason: 'Sharp detail across texture' },
    { setting: 'ISO', value: '100', reason: 'Maximum detail, no noise in shadows' },
    { setting: 'Focus', value: 'Manual with magnification', reason: 'Precise focus on texture plane' },
    { setting: 'Tripod', value: 'Always for macro/detail', reason: 'Eliminate shake, consistent framing' },
    { setting: 'Sharpening', value: 'Increase in post', reason: 'Enhance texture detail' }
  ];

  const findTextures = [
    { location: 'Nature', subjects: 'Bark, rocks, water, sand, feathers, leaves' },
    { location: 'Urban', subjects: 'Brick, concrete, rust, graffiti, manhole covers' },
    { location: 'Home', subjects: 'Fabric, food, wood furniture, tiles, walls' },
    { location: 'Beach', subjects: 'Sand ripples, shells, driftwood, wet rocks' },
    { location: 'Markets', subjects: 'Produce, textiles, crafts, baskets' }
  ];

  const compositionTips = [
    'Fill the frame - no distracting elements',
    'Use rule of thirds for single texture focal point',
    'Create contrast - rough next to smooth',
    'Repetition and patterns create visual rhythm',
    'Include scale reference when helpful',
    'Try different angles on same texture'
  ];

  const postProcessing = [
    'Increase clarity/texture slider',
    'Boost contrast in texture areas',
    'Selective sharpening on key details',
    'Convert to B&W to emphasize form over color',
    'Dodge and burn to enhance depth',
    'Crop tightly to eliminate distractions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧱 Texture Photography</h1>
        <p className="text-gray-400 mb-8">Capture the tactile quality of surfaces</p>

        {/* Texture Types */}
        <h2 className="text-2xl font-bold mb-4">📋 Texture Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {textureTypes.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400 mb-2">{item.type}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.examples}</p>
              <p className="text-xs text-green-400">💡 {item.tips}</p>
            </div>
          ))}
        </div>

        {/* Lighting */}
        <h2 className="text-2xl font-bold mb-4">💡 Lighting for Texture</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {lightingForTexture.map((row, i) => (
            <div key={i} className="p-4 border-b border-gray-700 last:border-0">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="font-semibold text-yellow-400 w-40">{row.light}</div>
                <div className="text-blue-400 w-32">{row.angle}</div>
                <div className="text-gray-400 text-sm flex-1">{row.effect}</div>
              </div>
              <p className="text-xs text-green-400 mt-1">Best for: {row.best}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-24">{row.setting}</div>
              <div className="text-green-400 w-40">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Find Textures */}
        <h2 className="text-2xl font-bold mb-4">🔍 Where to Find Textures</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {findTextures.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400 mb-1">{item.location}</h3>
              <p className="text-sm text-gray-400">{item.subjects}</p>
            </div>
          ))}
        </div>

        {/* Composition & Post */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🖼️ Composition Tips</h2>
            {compositionTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-purple-400">•</span>
                {tip}
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💻 Post-Processing</h2>
            {postProcessing.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-green-400">•</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}