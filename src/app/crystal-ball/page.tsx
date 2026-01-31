'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CrystalBallPage() {
  const ballSizes = [
    { size: '60mm', weight: '310g', use: 'Travel, portability', price: '$15-25' },
    { size: '80mm', weight: '730g', use: 'Best all-around', price: '$20-35' },
    { size: '100mm', weight: '1.4kg', use: 'Maximum detail', price: '$30-50' },
    { size: '110mm+', weight: '2kg+', use: 'Professional, heavy', price: '$50+' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Aperture Priority', reason: 'Control DOF around ball' },
    { setting: 'Aperture', value: 'f/2.8 - f/4', reason: 'Sharp ball, blurred background' },
    { setting: 'Focus', value: 'Manual on ball surface', reason: 'AF may hunt' },
    { setting: 'Focal Length', value: '50-85mm', reason: 'Compress scene, fill frame' },
    { setting: 'Distance', value: 'Close to ball', reason: 'Ball fills more frame' }
  ];

  const compositions = [
    { comp: 'Centered Ball', desc: 'Ball in middle of frame', effect: 'Classic, symmetrical' },
    { comp: 'Rule of Thirds', desc: 'Ball offset', effect: 'Dynamic, context visible' },
    { comp: 'Foreground Ball', desc: 'Large ball, scene behind', effect: 'Dramatic, immersive' },
    { comp: 'Held in Hand', desc: 'Human element', effect: 'Personal, scale reference' },
    { comp: 'Resting on Surface', desc: 'Natural placement', effect: 'Discovered, organic' },
    { comp: 'Multiple Balls', desc: '2-3 balls together', effect: 'Complex, artistic' }
  ];

  const bestSubjects = [
    { subject: 'Cityscapes', why: 'Buildings curve beautifully', tip: 'Skylines, architecture' },
    { subject: 'Sunsets/Sunrises', why: 'Inverted colors are stunning', tip: 'Sun directly in ball' },
    { subject: 'Beaches', why: 'Sand, water, sky all captured', tip: 'Ball partially in water' },
    { subject: 'Flowers', why: 'Creates bubble of color', tip: 'Get close to blooms' },
    { subject: 'Forests', why: 'Trees converge in sphere', tip: 'Look up with ball' },
    { subject: 'Night Lights', why: 'Bokeh surrounds ball', tip: 'City lights, Christmas lights' }
  ];

  const safetyTips = [
    'Crystal ball focuses sunlight - FIRE HAZARD',
    'Never leave in direct sun unattended',
    'Carry in padded pouch when not shooting',
    'Can burn skin, start fires, damage car interiors',
    'Point away from sun when not shooting',
    'Store safely, not in sunlight'
  ];

  const editingTips = [
    'Flip image 180° to correct inversion (optional)',
    'Increase clarity/contrast on ball',
    'Vignette to draw eye to ball',
    'Clone out hand holding ball if desired',
    'Consider B&W for graphic effect',
    'Multiple ball shots can be composited'
  ];

  const alternativeBalls = [
    'Acrylic balls - lighter, cheaper, scratch easier',
    'K9 crystal - standard, good clarity',
    'Optical glass - highest quality, expensive',
    'Marble spheres - opaque, different look',
    'Glass fishing floats - vintage look'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔮 Crystal Ball Photography</h1>
        <p className="text-gray-400 mb-8">Capture the world in a magical sphere</p>

        {/* Safety Warning */}
        <div className="bg-red-900/30 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ SAFETY WARNING</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {safetyTips.map((s, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">!</span>{s}</div>)}
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">📏 Ball Size Guide</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-4 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Size</div><div>Weight</div><div>Best For</div><div>Price</div>
          </div>
          {ballSizes.map((b, i) => (
            <div key={i} className="grid grid-cols-4 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-blue-400">{b.size}</div>
              <div className="text-gray-400">{b.weight}</div>
              <div>{b.use}</div>
              <div className="text-green-400">{b.price}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🖼️ Composition Ideas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {compositions.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.comp}</h3>
              <p className="text-sm text-gray-400">{c.desc}</p>
              <p className="text-xs text-green-400 mt-1">Effect: {c.effect}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📸 Best Subjects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {bestSubjects.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{s.subject}</h3>
              <p className="text-sm text-gray-400">{s.why}</p>
              <p className="text-xs text-blue-400 mt-1">💡 {s.tip}</p>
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
            <h2 className="text-xl font-bold mb-4">💻 Editing Tips</h2>
            {editingTips.map((e, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{e}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔵 Alternatives</h2>
            {alternativeBalls.map((a, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{a}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}