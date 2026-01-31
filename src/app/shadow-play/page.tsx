'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShadowPlayPage() {
  const shadowTypes = [
    { type: 'Hard Shadows', source: 'Small, direct light', effect: 'Sharp edges, dramatic', mood: 'Mysterious, noir' },
    { type: 'Soft Shadows', source: 'Large, diffused light', effect: 'Gentle gradients', mood: 'Romantic, soft' },
    { type: 'Cast Shadows', source: 'Object blocking light', effect: 'Shapes on surfaces', mood: 'Graphic, storytelling' },
    { type: 'Projected Shadows', source: 'Gobos, patterns', effect: 'Texture overlays', mood: 'Creative, cinematic' }
  ];

  const techniques = [
    { technique: 'Window Blinds', setup: 'Subject near blinds', effect: 'Striped light pattern', tip: 'Angle for best shadows' },
    { technique: 'Plants/Foliage', setup: 'Light through leaves', effect: 'Organic shadows', tip: 'Morning/evening sun best' },
    { technique: 'Lace/Fabric', setup: 'Between light and subject', effect: 'Intricate patterns', tip: 'Stretch taut for clarity' },
    { technique: 'Hands/Body', setup: 'Self-cast shadows', effect: 'Silhouettes, shapes', tip: 'Single hard light source' },
    { technique: 'Gobos/Cutouts', setup: 'DIY pattern blockers', effect: 'Custom shapes', tip: 'Closer to subject = sharper' },
    { technique: 'Architecture', setup: 'Use existing structures', effect: 'Environmental shadows', tip: 'Time of day critical' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual', reason: 'Control highlight/shadow ratio' },
    { setting: 'Metering', value: 'Spot on highlights', reason: 'Preserve bright areas' },
    { setting: 'Exposure', value: 'Slightly under', reason: 'Deepen shadows' },
    { setting: 'Contrast', value: 'High in post', reason: 'Enhance shadow drama' }
  ];

  const lightPositions = [
    { position: 'Side (90°)', effect: 'Half face lit, half shadow', use: 'Dramatic portraits' },
    { position: 'Behind (back)', effect: 'Silhouette, rim light', use: 'Mystery, anonymity' },
    { position: 'Above (top)', effect: 'Eye sockets shadow', use: 'Ominous, villain' },
    { position: 'Below (under)', effect: 'Horror lighting', use: 'Scary, unnatural' },
    { position: 'Angle (45°)', effect: 'Rembrandt triangle', use: 'Classic portrait' }
  ];

  const creativeIdeas = [
    'Shadow as second subject',
    'Shadow reveals hidden story',
    'Only shadow visible, subject hidden',
    'Shadow distorted/elongated',
    'Multiple shadows from multiple lights',
    'Color gels on shadow-casting light',
    'Moving shadows (video/sequence)',
    'Shadow self-portraits'
  ];

  const editingTips = [
    'Increase contrast substantially',
    'Deepen blacks, don\'t clip',
    'Selective dodging on lit areas',
    'Try B&W for pure graphic effect',
    'Vignette to darken edges',
    'High clarity on shadow edges'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌑 Shadow Play Photography</h1>
        <p className="text-gray-400 mb-8">Use shadows as a creative element</p>

        <h2 className="text-2xl font-bold mb-4">🎭 Shadow Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {shadowTypes.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.type}</h3>
              <p className="text-sm text-gray-400">{s.source}</p>
              <p className="text-xs text-blue-400">{s.effect}</p>
              <p className="text-xs text-yellow-400 mt-1">Mood: {s.mood}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🔧 Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{t.technique}</h3>
              <p className="text-sm text-gray-400">{t.setup}</p>
              <p className="text-xs text-green-400">Effect: {t.effect}</p>
              <p className="text-xs text-blue-400 mt-1">💡 {t.tip}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">💡 Light Positions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {lightPositions.map((l, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{l.position}</h3>
              <p className="text-sm text-gray-400">{l.effect}</p>
              <p className="text-xs text-green-400">Use: {l.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.setting}:</span>
                <span className="text-gray-400 ml-2">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Creative Ideas</h2>
            {creativeIdeas.map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{c}</div>)}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💻 Editing</h2>
            {editingTips.map((e, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{e}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}