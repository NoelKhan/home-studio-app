'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LevitationPage() {
  const techniques = [
    { technique: 'Hidden Support', difficulty: 'Easy', desc: 'Object on stand/stool, clone out support in post', shots: '2 (with and without support)' },
    { technique: 'Throw and Catch', difficulty: 'Medium', desc: 'Toss object, capture mid-air with fast shutter', shots: 'Many attempts' },
    { technique: 'Jump Shot', difficulty: 'Medium', desc: 'Subject jumps, capture at peak height', shots: 'Burst mode' },
    { technique: 'Fishing Line', difficulty: 'Medium', desc: 'Suspend objects with thin line, remove in post', shots: '1-2' },
    { technique: 'Glass Surface', difficulty: 'Medium', desc: 'Object on clean glass, shoot from below', shots: '1' },
    { technique: 'Composite Layers', difficulty: 'Hard', desc: 'Multiple shots combined in Photoshop', shots: '3-10+' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual', reason: 'Consistent exposure for composites' },
    { setting: 'Aperture', value: 'f/8 - f/11', reason: 'Sharp throughout, easier blending' },
    { setting: 'Shutter', value: '1/500+ for throws', reason: 'Freeze motion mid-air' },
    { setting: 'ISO', value: 'As needed for shutter', reason: 'Balance with shutter speed' },
    { setting: 'Focus', value: 'Manual, pre-focused', reason: 'Consistent focus point' },
    { setting: 'Tripod', value: 'Essential for composites', reason: 'Same framing between shots' }
  ];

  const supportRemoval = [
    { method: 'Clone Stamp', desc: 'Paint over support with surrounding area', best: 'Simple backgrounds' },
    { method: 'Content-Aware Fill', desc: 'Select support, let PS fill automatically', best: 'Medium complexity' },
    { method: 'Layer Masking', desc: 'Background plate + subject plate combined', best: 'Complex scenes' },
    { method: 'Frequency Separation', desc: 'Remove while preserving texture', best: 'Advanced retouching' }
  ];

  const subjectIdeas = [
    { subject: 'Books', pose: 'Open, pages fluttering', effect: 'Magical, Harry Potter style' },
    { subject: 'Food', pose: 'Ingredients floating to pot/plate', effect: 'Dynamic cooking shots' },
    { subject: 'Person', pose: 'Lying on support, relaxed pose', effect: 'Dreamy, surreal' },
    { subject: 'Clothing', pose: 'Stuffed to hold shape, hung', effect: 'Invisible person' },
    { subject: 'Water', pose: 'Throw and freeze mid-splash', effect: 'Suspended droplets' },
    { subject: 'Everyday Objects', pose: 'Multiple items arranged in air', effect: 'Chaos/organized chaos' }
  ];

  const compositeWorkflow = [
    { step: 1, action: 'Lock tripod, set camera to manual everything' },
    { step: 2, action: 'Shoot clean background plate (nothing in scene)' },
    { step: 3, action: 'Add subject on support, shoot' },
    { step: 4, action: 'Remove support, shoot if needed for texture' },
    { step: 5, action: 'In PS: Stack layers, mask out support using background' },
    { step: 6, action: 'Add shadows, adjust lighting consistency' }
  ];

  const shadowTips = [
    'Levitating objects still need shadows to look real',
    'Shadow position indicates light direction',
    'Soft shadows for higher float, harder for lower',
    'Paint shadows on separate layer (blend mode: Multiply)',
    'Study real shadows before creating fake ones',
    'Too perfect = fake looking'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🪄 Levitation Photography</h1>
        <p className="text-gray-400 mb-8">Make objects and people defy gravity</p>

        {/* Techniques */}
        <h2 className="text-2xl font-bold mb-4">🎯 Levitation Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {techniques.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-purple-400">{item.technique}</h3>
                <span className={`text-xs px-2 py-0.5 rounded ${item.difficulty === 'Easy' ? 'bg-green-900 text-green-400' : item.difficulty === 'Medium' ? 'bg-yellow-900 text-yellow-400' : 'bg-red-900 text-red-400'}`}>{item.difficulty}</span>
              </div>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-blue-400">Shots needed: {item.shots}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-24">{row.setting}</div>
              <div className="text-green-400 w-44">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Subject Ideas */}
        <h2 className="text-2xl font-bold mb-4">💡 Subject Ideas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {subjectIdeas.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{item.subject}</h3>
              <p className="text-sm text-gray-400">{item.pose}</p>
              <p className="text-sm text-blue-400">{item.effect}</p>
            </div>
          ))}
        </div>

        {/* Composite Workflow */}
        <h2 className="text-2xl font-bold mb-4">📋 Composite Workflow</h2>
        <div className="flex flex-wrap gap-4 mb-8">
          {compositeWorkflow.map((item) => (
            <div key={item.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[250px]">
              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center font-bold mb-2">{item.step}</div>
              <p className="text-sm">{item.action}</p>
            </div>
          ))}
        </div>

        {/* Support Removal & Shadows */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔧 Support Removal Methods</h2>
            {supportRemoval.map((m, i) => (
              <div key={i} className="mb-3">
                <h3 className="font-semibold text-blue-400">{m.method}</h3>
                <p className="text-sm text-gray-400">{m.desc}</p>
                <p className="text-xs text-green-400">Best for: {m.best}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🌑 Shadow Tips</h2>
            {shadowTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-gray-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}