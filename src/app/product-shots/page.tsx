'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ProductShotsPage() {
  const productTypes = [
    { type: 'E-commerce White', desc: 'Clean white background', use: 'Amazon, eBay, Shopify', lighting: 'Soft, even, shadowless' },
    { type: 'Lifestyle', desc: 'Product in use context', use: 'Social media, ads', lighting: 'Natural, environmental' },
    { type: 'Hero Shot', desc: 'Dramatic, eye-catching', use: 'Marketing, packaging', lighting: 'Dramatic, shaped' },
    { type: 'Detail/Macro', desc: 'Close-up textures, features', use: 'Technical specs', lighting: 'Revealing, textured' },
    { type: 'Scale Shot', desc: 'Size reference with objects', use: 'Customer clarity', lighting: 'Clean, informative' },
    { type: 'Packaging', desc: 'Product with box/packaging', use: 'Unboxing, retail', lighting: 'Professional, clean' }
  ];

  const lightingSetups = [
    { setup: 'Two Light White BG', lights: '2 on background, 1-2 on product', result: 'Pure white, floating' },
    { setup: 'Soft Box Key + Fill', lights: 'Main soft box + reflector fill', result: 'Gentle shadows, dimension' },
    { setup: 'Strip Light Edges', lights: 'Strip boxes on sides', result: 'Edge definition, premium look' },
    { setup: 'Light Tent/Cube', lights: 'Surround diffusion + 2 lights', result: 'Even, reflections controlled' }
  ];

  const cameraSettings = [
    { setting: 'Aperture', value: 'f/8 - f/11', reason: 'Sharp throughout product' },
    { setting: 'ISO', value: '100', reason: 'Maximum quality' },
    { setting: 'Focal Length', value: '50-100mm', reason: 'No distortion' },
    { setting: 'Tripod', value: 'Essential', reason: 'Consistent framing' },
    { setting: 'Tethered', value: 'Recommended', reason: 'Check focus on large screen' }
  ];

  const reflectiveProducts = [
    'Use larger light sources',
    'Black cards to control reflections',
    'Dulling spray for extreme cases',
    'Polarizing filter helps',
    'Light tent for full control',
    'Watch for camera reflection'
  ];

  const whiteBackground = [
    'Light background 1-2 stops brighter',
    'Separate product from background',
    'Use infinity curve or sweep',
    'Check histogram - pure white = 255',
    'Watch for color cast on product',
    'May need to composite in post'
  ];

  const workflow = [
    { step: 1, action: 'Clean product thoroughly' },
    { step: 2, action: 'Set up background and lighting' },
    { step: 3, action: 'Position product, check angles' },
    { step: 4, action: 'Test shots, adjust lighting' },
    { step: 5, action: 'Shoot multiple angles' },
    { step: 6, action: 'Detail shots of features' },
    { step: 7, action: 'Lifestyle/context shots' },
    { step: 8, action: 'Post-process, deliver' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Product Photography</h1>
        <p className="text-gray-400 mb-8">Professional techniques for commercial product shots</p>

        <h2 className="text-2xl font-bold mb-4">📸 Shot Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {productTypes.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{p.type}</h3>
              <p className="text-sm text-gray-400">{p.desc}</p>
              <p className="text-xs text-blue-400">Use: {p.use}</p>
              <p className="text-xs text-green-400 mt-1">Light: {p.lighting}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">💡 Lighting Setups</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {lightingSetups.map((l, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{l.setup}</h3>
              <p className="text-sm text-gray-400">{l.lights}</p>
              <p className="text-xs text-green-400 mt-1">Result: {l.result}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📋 Workflow</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {workflow.map((w) => (
            <div key={w.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[160px]">
              <div className="w-7 h-7 rounded-full bg-yellow-600 flex items-center justify-center font-bold text-sm mb-2">{w.step}</div>
              <p className="text-sm">{w.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Camera Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.setting}:</span>
                <span className="text-gray-400 ml-2">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✨ Reflective Products</h2>
            {reflectiveProducts.map((r, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{r}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⬜ White Background</h2>
            {whiteBackground.map((w, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{w}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}