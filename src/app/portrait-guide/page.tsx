'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface PortraitStyle {
  id: string;
  name: string;
  icon: string;
  description: string;
  lightingSetup: string;
  settings: { setting: string; value: string }[];
  tips: string[];
  mood: string;
}

export default function PortraitGuidePage() {
  const [selectedStyle, setSelectedStyle] = useState('classic');

  const portraitStyles: PortraitStyle[] = [
    {
      id: 'classic',
      name: 'Classic Headshot',
      icon: '👔',
      description: 'Professional headshots for business, LinkedIn, or corporate use.',
      lightingSetup: 'Rembrandt or Loop lighting with fill',
      mood: 'Professional, Confident, Approachable',
      settings: [
        { setting: 'Focal Length', value: '85mm equivalent (50mm on 550D)' },
        { setting: 'Aperture', value: 'f/2.8 - f/4' },
        { setting: 'Background', value: 'Solid gray/white, 5+ feet back' },
        { setting: 'Key Light', value: '45° to side, slightly above eye level' }
      ],
      tips: [
        'Chin slightly forward and down',
        'Turn shoulders 30-45° to camera',
        'Catch light in eyes is essential',
        'Watch for double chin - camera at eye level or slightly above'
      ]
    },
    {
      id: 'beauty',
      name: 'Beauty Portrait',
      icon: '💄',
      description: 'High-fashion beauty shots emphasizing makeup and skin.',
      lightingSetup: 'Butterfly/Paramount or clamshell lighting',
      mood: 'Glamorous, Polished, Editorial',
      settings: [
        { setting: 'Focal Length', value: '85-100mm equivalent' },
        { setting: 'Aperture', value: 'f/5.6 - f/8 (more DOF for face)' },
        { setting: 'Key Light', value: 'Directly above and in front' },
        { setting: 'Fill', value: 'Reflector under chin (clamshell)' }
      ],
      tips: [
        'Perfect skin in-camera saves editing time',
        'Shadow under nose should be small and centered',
        'Use ring light or beauty dish',
        'Hair light adds separation'
      ]
    },
    {
      id: 'environmental',
      name: 'Environmental Portrait',
      icon: '🏠',
      description: 'Subject in their natural environment telling their story.',
      lightingSetup: 'Natural + fill flash or reflector',
      mood: 'Authentic, Contextual, Storytelling',
      settings: [
        { setting: 'Focal Length', value: '35-50mm for context' },
        { setting: 'Aperture', value: 'f/4 - f/8 (show environment)' },
        { setting: 'Shutter', value: '1/125+ to freeze subject' },
        { setting: 'Flash', value: 'Fill at -1 to -2 FEC' }
      ],
      tips: [
        'Environment should support the story',
        'Balance ambient with flash',
        'Include tools of their trade',
        'Give subject something to do with hands'
      ]
    },
    {
      id: 'dramatic',
      name: 'Dramatic/Low Key',
      icon: '🎭',
      description: 'High contrast portraits with deep shadows and mood.',
      lightingSetup: 'Single key light, no fill, black background',
      mood: 'Intense, Mysterious, Artistic',
      settings: [
        { setting: 'Aperture', value: 'f/4 - f/5.6' },
        { setting: 'Background', value: 'Black, unlit' },
        { setting: 'Key Light', value: '90° side light (split) or Rembrandt' },
        { setting: 'Exposure', value: 'Expose for highlights, let shadows fall' }
      ],
      tips: [
        'One light is often enough',
        'Feather light for gradual falloff',
        'Black V-flats absorb spill',
        'Post-process to deepen blacks'
      ]
    },
    {
      id: 'highkey',
      name: 'High Key',
      icon: '☀️',
      description: 'Bright, airy portraits with minimal shadows.',
      lightingSetup: 'Multiple lights, white background overexposed',
      mood: 'Clean, Fresh, Optimistic',
      settings: [
        { setting: 'Background', value: 'White, +1 to +2 stops over subject' },
        { setting: 'Aperture', value: 'f/5.6 - f/8' },
        { setting: 'Fill Ratio', value: '1:1 or 2:1 (very low contrast)' },
        { setting: 'Subject Lighting', value: 'Even, soft, frontal' }
      ],
      tips: [
        'Overexpose background but not subject',
        'Watch for lens flare from bright background',
        'Use flags to keep background light off subject',
        'Great for families and children'
      ]
    },
    {
      id: 'natural',
      name: 'Natural Light',
      icon: '🌤️',
      description: 'Using only available light for authentic, soft portraits.',
      lightingSetup: 'Window light, open shade, golden hour',
      mood: 'Soft, Natural, Intimate',
      settings: [
        { setting: 'Aperture', value: 'f/1.8 - f/2.8' },
        { setting: 'ISO', value: 'Auto or 400-1600 indoors' },
        { setting: 'WB', value: 'Shade or Cloudy for warmth' },
        { setting: 'Position', value: 'Subject facing window at 45°' }
      ],
      tips: [
        'North-facing windows = consistent soft light',
        'Sheer curtains diffuse harsh sun',
        'Use reflector to fill shadow side',
        'Golden hour = most flattering outdoor light'
      ]
    }
  ];

  const currentStyle = portraitStyles.find(s => s.id === selectedStyle) || portraitStyles[0];

  const lightingPatterns = [
    { name: 'Rembrandt', description: 'Triangle of light on shadow side cheek', icon: '🔺', difficulty: 'Intermediate' },
    { name: 'Loop', description: 'Small shadow loops from nose toward cheek', icon: '➰', difficulty: 'Easy' },
    { name: 'Butterfly', description: 'Shadow directly under nose, symmetrical', icon: '🦋', difficulty: 'Easy' },
    { name: 'Split', description: 'Half face lit, half in shadow', icon: '◐', difficulty: 'Easy' },
    { name: 'Broad', description: 'Lit side of face toward camera', icon: '📐', difficulty: 'Easy' },
    { name: 'Short', description: 'Shadow side of face toward camera (slimming)', icon: '📏', difficulty: 'Intermediate' }
  ];

  const commonMistakes = [
    { mistake: 'Shooting too wide', fix: 'Use 50mm+ to avoid distortion', icon: '📷' },
    { mistake: 'Eyes out of focus', fix: 'Focus on nearest eye, use f/2.8+', icon: '👁️' },
    { mistake: 'Harsh shadows', fix: 'Add fill light or reflector', icon: '💡' },
    { mistake: 'Awkward hands', fix: 'Give subject something to hold', icon: '🤲' },
    { mistake: 'Merging backgrounds', fix: 'Separate subject from background', icon: '🎭' },
    { mistake: 'Dead eyes', fix: 'Engage conversation, catch lights', icon: '✨' }
  ];

  const directionTips = [
    'Breathe in... now slowly exhale (relaxes face)',
    'Think of something that makes you genuinely happy',
    'Pretend your best friend just walked in',
    'Drop your shoulders and relax your jaw',
    'Lean slightly toward the camera',
    'Eyes follow my hand... and look right at me'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤 Portrait Photography Guide</h1>
        <p className="text-gray-400 mb-8">Master portrait techniques for stunning people photography</p>

        {/* Style Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {portraitStyles.map(style => (
            <button
              key={style.id}
              onClick={() => setSelectedStyle(style.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedStyle === style.id
                  ? 'bg-pink-600 ring-2 ring-pink-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{style.icon}</div>
              <div className="text-xs font-medium">{style.name}</div>
            </button>
          ))}
        </div>

        {/* Selected Style Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center text-3xl">
              {currentStyle.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentStyle.name}</h2>
              <p className="text-gray-400">{currentStyle.description}</p>
              <div className="flex gap-4 mt-2 text-sm">
                <span className="text-pink-400">💡 {currentStyle.lightingSetup}</span>
                <span className="text-purple-400">🎭 {currentStyle.mood}</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Settings */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-3">⚙️ Camera Settings</h3>
              <div className="space-y-2">
                {currentStyle.settings.map((s, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-400">{s.setting}</span>
                    <span className="text-white">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-yellow-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-400 mb-3">💡 Pro Tips</h3>
              <ul className="space-y-2 text-sm">
                {currentStyle.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Lighting Patterns */}
        <h2 className="text-2xl font-bold mb-4">💡 Classic Lighting Patterns</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {lightingPatterns.map((pattern, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{pattern.icon}</span>
                <div>
                  <h3 className="font-semibold">{pattern.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    pattern.difficulty === 'Easy' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'
                  }`}>{pattern.difficulty}</span>
                </div>
              </div>
              <p className="text-sm text-gray-400">{pattern.description}</p>
            </div>
          ))}
        </div>

        {/* Common Mistakes */}
        <h2 className="text-2xl font-bold mb-4">❌ Common Mistakes & Fixes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {commonMistakes.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{item.icon}</span>
                <span className="font-semibold text-red-400">{item.mistake}</span>
              </div>
              <p className="text-sm text-green-400">✓ {item.fix}</p>
            </div>
          ))}
        </div>

        {/* Direction Phrases */}
        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">🗣️ Direction Phrases</h2>
          <p className="text-sm text-gray-400 mb-4">Use these to get natural expressions from your subjects:</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {directionTips.map((tip, i) => (
              <div key={i} className="bg-gray-900/50 rounded-lg p-3 text-sm italic text-gray-300">
                &ldquo;{tip}&rdquo;
              </div>
            ))}
          </div>
        </div>

        {/* Canon 550D Portrait Settings */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">📷 Canon 550D Portrait Quick Setup</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-400">Mode</div>
              <div className="text-lg font-bold">Av (Aperture Priority)</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-400">Picture Style</div>
              <div className="text-lg font-bold">Portrait (or Neutral for RAW)</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-400">AF Point</div>
              <div className="text-lg font-bold">Single point on eye</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-400">Metering</div>
              <div className="text-lg font-bold">Partial or Spot</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
