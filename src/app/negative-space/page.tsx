'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NegativeSpacePage() {
  const principles = [
    { principle: 'Less is More', desc: 'Empty space emphasizes subject', ratio: '60-80% empty' },
    { principle: 'Breathing Room', desc: 'Subject needs space to "exist"', ratio: 'Subject not crowded' },
    { principle: 'Visual Rest', desc: 'Eyes need places to pause', ratio: 'Balance busy/empty' },
    { principle: 'Story Space', desc: 'Room for imagination', ratio: 'Depends on narrative' }
  ];

  const subjectPlacement = [
    { placement: 'Rule of Thirds', desc: 'Subject on grid intersection', effect: 'Classic, balanced' },
    { placement: 'Extreme Edge', desc: 'Subject at frame edge', effect: 'Tension, drama' },
    { placement: 'Center Tiny', desc: 'Small subject, vast empty', effect: 'Isolation, loneliness' },
    { placement: 'Looking Space', desc: 'Space in direction subject faces', effect: 'Natural, comfortable' },
    { placement: 'Moving Space', desc: 'Space ahead of moving subject', effect: 'Sense of journey' }
  ];

  const backgrounds = [
    'Clear sky - infinite feeling',
    'Fog/mist - mystery, simplicity',
    'Plain walls - studio, clean',
    'Water - calm, reflective',
    'Snow - pure, minimal',
    'Sand/desert - vastness',
    'Solid color seamless - commercial'
  ];

  const subjectIdeas = [
    { subject: 'Single Person', composition: 'Figure in vast landscape', mood: 'Solitude, contemplation' },
    { subject: 'Tree/Plant', composition: 'Against clear sky', mood: 'Life, growth, nature' },
    { subject: 'Bird', composition: 'In flight, empty sky', mood: 'Freedom, aspiration' },
    { subject: 'Building', composition: 'Against minimal sky', mood: 'Architecture, clean' },
    { subject: 'Product', composition: 'Floating in white space', mood: 'Commercial, premium' }
  ];

  const cameraSettings = [
    { setting: 'Focal Length', value: 'Any - depends on story', reason: 'Wide = more space, tele = compression' },
    { setting: 'Aperture', value: 'f/8-16 for landscapes', reason: 'Keep space sharp or blur' },
    { setting: 'Exposure', value: 'Often bright/high key', reason: 'Clean, minimal feeling' },
    { setting: 'Framing', value: 'Leave intentional empty area', reason: 'Space is the composition' }
  ];

  const postTips = [
    'Crop to enhance empty areas',
    'Remove distracting elements',
    'Simplify colors',
    'Consider B&W for purity',
    'Add subtle vignette',
    'Increase clarity on subject only'
  ];

  const commonMistakes = [
    { mistake: 'Boring vs. intentional', fix: 'Empty must serve purpose' },
    { mistake: 'Cluttered subject', fix: 'Simplify subject too' },
    { mistake: 'Wrong proportions', fix: 'Test different crops' },
    { mistake: 'Distracting background', fix: 'Truly empty, clean space' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⬜ Negative Space Photography</h1>
        <p className="text-gray-400 mb-8">Make emptiness your creative tool</p>

        <h2 className="text-2xl font-bold mb-4">📐 Principles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {principles.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{p.principle}</h3>
              <p className="text-sm text-gray-400">{p.desc}</p>
              <p className="text-xs text-green-400 mt-1">{p.ratio}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📍 Subject Placement</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {subjectPlacement.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.placement}</h3>
              <p className="text-sm text-gray-400">{s.desc}</p>
              <p className="text-xs text-yellow-400 mt-1">{s.effect}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📸 Subject Ideas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {subjectIdeas.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{s.subject}</h3>
              <p className="text-sm text-gray-400">{s.composition}</p>
              <p className="text-xs text-green-400 mt-1">Mood: {s.mood}</p>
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
            <h2 className="text-xl font-bold mb-4">🎨 Backgrounds</h2>
            {backgrounds.map((b, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{b}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💻 Post Tips</h2>
            {postTips.map((p, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{p}</div>)}
          </div>
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Avoid</h2>
            {commonMistakes.map((m, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-red-400 text-xs">✗ {m.mistake}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}