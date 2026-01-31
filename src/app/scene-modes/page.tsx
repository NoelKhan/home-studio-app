'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface SceneMode {
  id: string;
  name: string;
  icon: string;
  description: string;
  autoSettings: { setting: string; value: string }[];
  bestFor: string[];
  limitations: string[];
  tips: string[];
}

export default function SceneModesPage() {
  const [selectedMode, setSelectedMode] = useState('portrait');

  const sceneModes: SceneMode[] = [
    {
      id: 'portrait',
      name: 'Portrait',
      icon: '👤',
      description: 'Optimizes for soft background blur (bokeh) and pleasing skin tones.',
      autoSettings: [
        { setting: 'Aperture', value: 'Wide (low f-number)' },
        { setting: 'Picture Style', value: 'Portrait (softer)' },
        { setting: 'AF Point', value: 'Auto selection' },
        { setting: 'Drive Mode', value: 'Continuous' },
        { setting: 'Flash', value: 'Auto pop-up' }
      ],
      bestFor: ['Headshots', 'Half-body portraits', 'Environmental portraits'],
      limitations: ['No aperture control', 'No manual ISO', 'Flash may fire unexpectedly'],
      tips: ['Use telephoto (50mm+) for best blur', 'Ensure good face lighting', 'Watch for harsh shadows with flash']
    },
    {
      id: 'landscape',
      name: 'Landscape',
      icon: '🏔️',
      description: 'Maximizes depth of field for sharp foreground to background.',
      autoSettings: [
        { setting: 'Aperture', value: 'Narrow (high f-number)' },
        { setting: 'Picture Style', value: 'Landscape (vivid)' },
        { setting: 'AF Point', value: 'Auto selection' },
        { setting: 'Drive Mode', value: 'Single shot' },
        { setting: 'Flash', value: 'Disabled' }
      ],
      bestFor: ['Scenic views', 'Cityscapes', 'Architecture', 'Nature'],
      limitations: ['Flash disabled', 'Slower shutter possible', 'Colors may be oversaturated'],
      tips: ['Use tripod in low light', 'Best at golden hour', 'Use wide angle lens']
    },
    {
      id: 'closeup',
      name: 'Close-up / Macro',
      icon: '🌸',
      description: 'Optimizes for photographing small subjects at close range.',
      autoSettings: [
        { setting: 'Aperture', value: 'Medium (for some blur)' },
        { setting: 'Picture Style', value: 'Standard' },
        { setting: 'AF Point', value: 'Center point' },
        { setting: 'Drive Mode', value: 'Single shot' },
        { setting: 'Flash', value: 'Auto' }
      ],
      bestFor: ['Flowers', 'Insects', 'Food', 'Products', 'Details'],
      limitations: ['Narrow depth of field', 'Requires steady hands', 'May need macro lens for true 1:1'],
      tips: ['Use tripod', 'Manual focus for precision', 'Watch your minimum focus distance']
    },
    {
      id: 'sports',
      name: 'Sports',
      icon: '🏃',
      description: 'Freezes fast action with high shutter speeds and continuous AF.',
      autoSettings: [
        { setting: 'Shutter', value: 'Fast (1/500+)' },
        { setting: 'ISO', value: 'Auto (higher if needed)' },
        { setting: 'AF Mode', value: 'AI Servo (tracking)' },
        { setting: 'Drive Mode', value: 'Continuous (3.7fps)' },
        { setting: 'Flash', value: 'Disabled' }
      ],
      bestFor: ['Sports', 'Kids playing', 'Pets', 'Cars', 'Action'],
      limitations: ['Flash disabled', 'May get high ISO noise', 'Limited to 3.7fps'],
      tips: ['Pan with subject', 'Pre-focus on expected position', 'Shoot in burst mode']
    },
    {
      id: 'night',
      name: 'Night Portrait',
      icon: '🌙',
      description: 'Balances flash exposure with ambient night lighting.',
      autoSettings: [
        { setting: 'Shutter', value: 'Slow (1-2 seconds)' },
        { setting: 'Flash', value: 'On with slow sync' },
        { setting: 'Picture Style', value: 'Portrait' },
        { setting: 'Red-eye', value: 'Enabled' },
        { setting: 'ISO', value: 'Auto (moderate)' }
      ],
      bestFor: ['People at night', 'City backgrounds', 'Events', 'Parties'],
      limitations: ['Tripod recommended', 'Subject must stay still', 'Background may blur'],
      tips: ['Use tripod or brace camera', 'Tell subject to stay still after flash', 'Include interesting backgrounds']
    },
    {
      id: 'noflash',
      name: 'Flash Off',
      icon: '🚫',
      description: 'Prevents flash from firing in any situation.',
      autoSettings: [
        { setting: 'Flash', value: 'Disabled' },
        { setting: 'ISO', value: 'Auto (higher range)' },
        { setting: 'Shutter', value: 'Auto (may be slow)' },
        { setting: 'Aperture', value: 'Wide open' },
        { setting: 'AF Assist', value: 'Disabled' }
      ],
      bestFor: ['Museums', 'Concerts', 'Churches', 'Sleeping babies', 'Natural light'],
      limitations: ['May get blur in low light', 'Higher noise at high ISO', 'Requires steady hands'],
      tips: ['Brace against wall or object', 'Use continuous shooting', 'Consider monopod']
    },
    {
      id: 'ca',
      name: 'Creative Auto (CA)',
      icon: '🎨',
      description: 'Simplified control with background blur slider and other easy options.',
      autoSettings: [
        { setting: 'Ambience', value: 'Selectable (Standard, Vivid, etc.)' },
        { setting: 'Background', value: 'Blur slider (Sharp↔Blurred)' },
        { setting: 'Drive Mode', value: 'Selectable' },
        { setting: 'Flash', value: 'Selectable' },
        { setting: 'Picture Style', value: 'Based on ambience' }
      ],
      bestFor: ['Learning photography', 'Quick creative shots', 'When you want some control'],
      limitations: ['Less control than PASM modes', 'No direct aperture/shutter access', 'Limited to preset options'],
      tips: ['Use blur slider to understand aperture effect', 'Experiment with ambience settings', 'Good stepping stone to manual modes']
    },
    {
      id: 'full-auto',
      name: 'Full Auto (Green Square)',
      icon: '🟢',
      description: 'Camera makes all decisions automatically.',
      autoSettings: [
        { setting: 'Everything', value: 'Automatic' },
        { setting: 'Flash', value: 'Auto pop-up' },
        { setting: 'AF', value: 'AI Focus (auto switching)' },
        { setting: 'Drive', value: 'Single shot' },
        { setting: 'ISO', value: 'Auto' }
      ],
      bestFor: ['Beginners', 'Snapshots', 'Handing camera to others', 'Quick moments'],
      limitations: ['No creative control', 'Flash may fire when unwanted', 'May not match your vision'],
      tips: ['Point and shoot', 'Trust the camera for casual shots', 'Move to CA mode for more control']
    }
  ];

  const currentMode = sceneModes.find(m => m.id === selectedMode) || sceneModes[0];

  const modeDialOrder = ['full-auto', 'ca', 'noflash', 'portrait', 'landscape', 'closeup', 'sports', 'night'];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎛️ Scene Modes Guide</h1>
        <p className="text-gray-400 mb-8">Understanding Canon 550D automatic scene modes and when to use them</p>

        {/* Mode Dial Visual */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4 text-center">Mode Dial - Scene Modes</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {modeDialOrder.map(modeId => {
              const mode = sceneModes.find(m => m.id === modeId);
              if (!mode) return null;
              return (
                <button
                  key={mode.id}
                  onClick={() => setSelectedMode(mode.id)}
                  className={`w-16 h-16 rounded-full flex flex-col items-center justify-center transition-all ${
                    selectedMode === mode.id
                      ? 'bg-blue-600 ring-2 ring-blue-400 scale-110'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  <span className="text-xl">{mode.icon}</span>
                  <span className="text-[10px] mt-1">{mode.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">Click a mode to see details</p>
        </div>

        {/* Selected Mode Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center text-4xl">
              {currentMode.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentMode.name}</h2>
              <p className="text-gray-400">{currentMode.description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Auto Settings */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-3">⚙️ Camera Auto-Selects</h3>
              <div className="space-y-2">
                {currentMode.autoSettings.map((setting, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-400">{setting.setting}</span>
                    <span className="text-white">{setting.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Best For */}
            <div className="bg-green-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-green-400 mb-3">✅ Best For</h3>
              <div className="flex flex-wrap gap-2">
                {currentMode.bestFor.map((use, i) => (
                  <span key={i} className="px-3 py-1 bg-green-900/50 rounded-full text-sm">
                    {use}
                  </span>
                ))}
              </div>
            </div>

            {/* Limitations */}
            <div className="bg-red-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-red-400 mb-3">⚠️ Limitations</h3>
              <ul className="space-y-1 text-sm">
                {currentMode.limitations.map((lim, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-red-400">•</span>
                    {lim}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tips */}
            <div className="bg-yellow-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-400 mb-3">💡 Tips</h3>
              <ul className="space-y-1 text-sm">
                {currentMode.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Scene Mode vs Creative Mode */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-orange-900/30 border border-orange-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-orange-400 mb-4">📷 Scene Modes (Basic Zone)</h2>
            <ul className="space-y-2 text-sm">
              <li>✓ Camera controls everything</li>
              <li>✓ Good for beginners</li>
              <li>✓ Quick, reliable results</li>
              <li>✗ Limited creative control</li>
              <li>✗ Can&apos;t shoot RAW (JPEG only)</li>
              <li>✗ Custom Functions ignored</li>
              <li>✗ Can&apos;t set ISO manually</li>
            </ul>
          </div>

          <div className="bg-blue-900/30 border border-blue-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-blue-400 mb-4">🎬 Creative Modes (P, Tv, Av, M)</h2>
            <ul className="space-y-2 text-sm">
              <li>✓ Full manual control available</li>
              <li>✓ RAW shooting enabled</li>
              <li>✓ Custom Functions apply</li>
              <li>✓ Set any ISO you want</li>
              <li>✓ Complete creative freedom</li>
              <li>✗ Steeper learning curve</li>
              <li>✗ More decisions to make</li>
            </ul>
          </div>
        </div>

        {/* When to Graduate */}
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">🎓 When to Move Beyond Scene Modes</h2>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-gray-900/50 rounded-lg p-4">
              <h3 className="font-semibold text-purple-400 mb-2">Start with P Mode</h3>
              <p className="text-gray-300">Program mode is like Full Auto but lets you override ISO, flash, and shoot RAW. Great transition!</p>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-4">
              <h3 className="font-semibold text-purple-400 mb-2">Try Aperture Priority (Av)</h3>
              <p className="text-gray-300">You control background blur (aperture), camera handles shutter. Most versatile mode.</p>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-4">
              <h3 className="font-semibold text-purple-400 mb-2">Master Manual (M)</h3>
              <p className="text-gray-300">Full control of aperture, shutter, and ISO. Essential for studio and tricky lighting.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
