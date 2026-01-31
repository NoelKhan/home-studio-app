'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MiniaturePhotoPage() {
  const techniques = [
    { technique: 'Tilt-Shift Lens', quality: 'Best', cost: '$$$', desc: 'Real optical effect, most control' },
    { technique: 'Post-Processing', quality: 'Good', cost: 'Free', desc: 'Fake blur gradient in software' },
    { technique: 'Lensbaby', quality: 'Good', cost: '$$', desc: 'Affordable tilt effect lens' },
    { technique: 'Freelensing', quality: 'Variable', cost: 'Free', desc: 'Tilt detached lens by hand' }
  ];

  const bestSubjects = [
    { subject: 'Cities from Above', tip: 'Tall buildings, observation decks', blur: 'Top & bottom bands' },
    { subject: 'Trains & Railways', tip: 'Rail yards, model-like tracks', blur: 'Top heavy' },
    { subject: 'Crowds & Events', tip: 'Concerts, markets, beaches', blur: 'Surrounding blur' },
    { subject: 'Construction Sites', tip: 'Equipment looks like toys', blur: 'Horizontal band' },
    { subject: 'Traffic & Roads', tip: 'Highways, intersections', blur: 'Top & bottom' },
    { subject: 'Boats & Harbors', tip: 'Marinas, shipping ports', blur: 'Top & bottom' }
  ];

  const cameraSettings = [
    { setting: 'Position', value: 'HIGH above subject', reason: 'Birds-eye view essential' },
    { setting: 'Aperture', value: 'Wide (f/2.8-4) for real, any for fake', reason: 'Shallow DOF or add in post' },
    { setting: 'Focal Length', value: '70-200mm', reason: 'Compress scene, isolate subject' },
    { setting: 'Exposure', value: 'Slight overexposure', reason: 'Bright = toy-like feel' }
  ];

  const postProcessSteps = [
    { step: 1, action: 'Open image in Photoshop/Lightroom' },
    { step: 2, action: 'Increase saturation/vibrance (+20-30%)' },
    { step: 3, action: 'Increase contrast and clarity' },
    { step: 4, action: 'Apply tilt-shift blur filter' },
    { step: 5, action: 'Position blur bands on top/bottom' },
    { step: 6, action: 'Adjust blur intensity (15-30px)' },
    { step: 7, action: 'Fine-tune transition smoothness' }
  ];

  const colorEnhancement = [
    'Boost saturation significantly',
    'Increase vibrance for toy-like colors',
    'Add warmth to highlights',
    'Increase contrast',
    'Boost clarity/texture slightly',
    'Consider slight vignette'
  ];

  const commonMistakes = [
    { mistake: 'Eye-level shooting', fix: 'Shoot from HIGH above - essential!' },
    { mistake: 'Too wide blur band', fix: 'Narrow, concentrated blur zone' },
    { mistake: 'Dull colors', fix: 'Boost saturation significantly' },
    { mistake: 'Wrong subjects', fix: 'Needs recognizable scale reference' },
    { mistake: 'Uneven blur', fix: 'Blur should follow ground plane' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏘️ Miniature Effect Photography</h1>
        <p className="text-gray-400 mb-8">Make real scenes look like tiny models</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-yellow-400">{t.technique}</h3>
                <span className="text-green-400 text-sm">{t.cost}</span>
              </div>
              <p className="text-sm text-blue-400">Quality: {t.quality}</p>
              <p className="text-xs text-gray-400 mt-1">{t.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📸 Best Subjects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {bestSubjects.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.subject}</h3>
              <p className="text-sm text-gray-400">{s.tip}</p>
              <p className="text-xs text-green-400 mt-1">Blur: {s.blur}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">💻 Post-Process Steps</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {postProcessSteps.map((s) => (
            <div key={s.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[170px]">
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm mb-2">{s.step}</div>
              <p className="text-sm">{s.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.setting}:</span>
                <span className="text-gray-400 ml-2">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎨 Color Enhancement</h2>
            {colorEnhancement.map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-orange-400">•</span>{c}</div>)}
          </div>
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Avoid These</h2>
            {commonMistakes.map((m, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-red-400">✗ {m.mistake}</span>
                <span className="text-green-400 text-xs ml-2">→ {m.fix}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}