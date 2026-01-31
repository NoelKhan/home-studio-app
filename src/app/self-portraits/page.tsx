'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SelfPortraitsPage() {
  const methods = [
    { method: 'Self-Timer', setup: 'Menu → Drive → 10s timer', pros: 'Built-in, no extra gear', cons: 'Limited time, run back and forth' },
    { method: 'Intervalometer', setup: 'Connect remote intervalometer', pros: 'Multiple shots, hands-free', cons: 'Extra purchase ($15-30)' },
    { method: 'RC-6 Remote', setup: 'Canon wireless remote', pros: 'Instant trigger, compact', cons: 'Short range, line of sight needed' },
    { method: 'Phone App', setup: 'WiFi-enabled cameras or adapter', pros: 'Live view on phone, easy', cons: '550D needs adapter, lag' },
    { method: 'Mirror', setup: 'Position mirror to see LCD', pros: 'See yourself while shooting', cons: 'Setup takes time' },
    { method: 'Tethering', setup: 'USB to laptop with Canon software', pros: 'Full control, live view', cons: 'Limited mobility' }
  ];

  const focusTechniques = [
    { technique: 'Stand-In Object', detail: 'Place object (light stand, lamp) at your position, focus on it, switch to manual' },
    { technique: 'Pre-Focus Spot', detail: 'Mark floor with tape, focus on that spot, stand on mark' },
    { technique: 'Face Detection', detail: 'If using Live View, enable face detect AF (limited on 550D)' },
    { technique: 'Wide Aperture Safety', detail: 'Use f/4-5.6 for more DOF margin for error' },
    { technique: 'Back Button Focus', detail: 'Set up BBF, focus once, then shoot without refocusing' },
    { technique: 'Multiple Shots', detail: 'Lean forward/back slightly between shots to nail focus' }
  ];

  const lightingSetups = [
    { setup: 'Window Light', position: '45° to window, reflector opposite', mood: 'Natural, soft, flattering' },
    { setup: 'Ring Light', position: 'Camera through center of ring', mood: 'Even, beauty/YouTube look' },
    { setup: 'Single Speedlight', position: '45° up and to side, softbox/umbrella', mood: 'Dramatic, professional' },
    { setup: 'Two Lights', position: 'Key light + fill or rim', mood: 'Studio quality, controlled' },
    { setup: 'Natural + Reflector', position: 'Outdoor open shade + reflector', mood: 'Bright, fresh' }
  ];

  const compositionIdeas = [
    'Classic headshot - shoulders and up, slight angle',
    'Environmental - include your workspace, hobby items',
    'Silhouette - backlit, mysterious mood',
    'Reflection - mirrors, windows, water',
    'Partial - hands, shadows, abstract',
    'Series - multiple expressions or outfits',
    'In action - doing what you love',
    'Negative space - small figure, large background'
  ];

  const tips = [
    'Shoot RAW for flexibility in post',
    'Take LOTS of shots - expressions vary',
    'Check focus after first few shots',
    'Use a consistent background you can replicate',
    'Prepare poses beforehand - study other portraits',
    'Wardrobe: simple colors, avoid busy patterns',
    'Shoot at your most energetic time of day',
    'Music helps you relax and look natural'
  ];

  const canon550dSettings = [
    { setting: 'Drive Mode', value: 'Self-timer 10s or 2s', note: '10s gives time to pose' },
    { setting: 'Continuous', value: '10s + continuous', note: 'Takes multiple shots after delay' },
    { setting: 'Focus', value: 'One-shot AF → Manual', note: 'Lock focus, then switch' },
    { setting: 'Aperture', value: 'f/2.8 - f/5.6', note: 'Balance blur and focus accuracy' },
    { setting: 'ISO', value: 'As low as possible', note: 'Clean skin, less noise' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤳 Self-Portrait Guide</h1>
        <p className="text-gray-400 mb-8">Be your own photographer and model</p>

        {/* Trigger Methods */}
        <h2 className="text-2xl font-bold mb-4">📱 Trigger Methods</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {methods.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400 mb-2">{item.method}</h3>
              <p className="text-xs text-gray-500 mb-2">{item.setup}</p>
              <p className="text-sm text-green-400">✓ {item.pros}</p>
              <p className="text-sm text-red-400">✗ {item.cons}</p>
            </div>
          ))}
        </div>

        {/* Focus Techniques */}
        <h2 className="text-2xl font-bold mb-4">🎯 Focus Techniques</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {focusTechniques.map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold text-purple-400 w-36 shrink-0">{item.technique}</div>
              <div className="text-gray-400 text-sm">{item.detail}</div>
            </div>
          ))}
        </div>

        {/* Lighting Setups */}
        <h2 className="text-2xl font-bold mb-4">💡 Lighting Setups</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {lightingSetups.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400 mb-2">{item.setup}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.position}</p>
              <p className="text-sm text-blue-400">Mood: {item.mood}</p>
            </div>
          ))}
        </div>

        {/* 550D Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Canon 550D Setup</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {canon550dSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 w-40">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.note}</div>
            </div>
          ))}
        </div>

        {/* Composition Ideas */}
        <h2 className="text-2xl font-bold mb-4">🖼️ Composition Ideas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {compositionIdeas.map((idea, i) => (
            <div key={i} className="bg-gray-800 rounded-lg p-3 text-sm">{idea}</div>
          ))}
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {tips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-purple-400">✦</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}