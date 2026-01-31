'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface LiveViewMode {
  id: string;
  name: string;
  icon: string;
  description: string;
  focusMethods: string[];
  advantages: string[];
  disadvantages: string[];
  bestFor: string[];
}

export default function LiveViewPage() {
  const [selectedMode, setSelectedMode] = useState('photo');

  const modes: LiveViewMode[] = [
    {
      id: 'photo',
      name: 'Live View (Photo)',
      icon: '📷',
      description: 'Uses the LCD screen to compose and capture still images instead of the optical viewfinder.',
      focusMethods: ['Contrast Detection AF', 'Face Detection', 'Manual Focus with magnification'],
      advantages: [
        'Precise composition on LCD',
        '10x magnification for manual focus',
        'Face detection autofocus',
        'Real-time exposure preview',
        'Silent shooting (no mirror slap)',
        'Easier low angle/high angle shots'
      ],
      disadvantages: [
        'Slower autofocus than viewfinder',
        'Higher battery consumption',
        'Harder to see in bright sunlight',
        'No continuous tracking AF',
        'Sensor heats up with extended use'
      ],
      bestFor: ['Landscapes', 'Architecture', 'Macro', 'Tripod work', 'Precise focus', 'Video framing']
    },
    {
      id: 'video',
      name: 'Video Mode',
      icon: '🎬',
      description: 'Record Full HD video at 1080p/30fps, 720p/60fps with manual exposure control.',
      focusMethods: ['Manual Focus recommended', 'Contrast AF (slow)', 'Pre-focus before recording'],
      advantages: [
        '1080p Full HD recording',
        '720p at 60fps for slow motion',
        'Manual exposure control',
        'External mic input',
        'Movie Servo AF available',
        'HDMI clean output possible'
      ],
      disadvantages: [
        '12-minute recording limit',
        'Rolling shutter effect',
        'Continuous AF is slow/noisy',
        'No headphone jack',
        'Moire in fine patterns',
        'Overheating with long use'
      ],
      bestFor: ['Short clips', 'B-roll', 'Interviews', 'Product videos', 'Music videos']
    },
    {
      id: 'quick',
      name: 'Quick Mode AF',
      icon: '⚡',
      description: 'Uses phase detection AF by briefly flipping down the mirror for faster autofocus.',
      focusMethods: ['Phase Detection (9-point)', 'Center cross-type point', 'Same as viewfinder AF'],
      advantages: [
        'Much faster than contrast AF',
        'Uses familiar 9-point system',
        'More reliable focus accuracy',
        'Works in lower light'
      ],
      disadvantages: [
        'Screen blacks out during focus',
        'Mirror movement causes vibration',
        'Not available during video',
        'Still slower than pure viewfinder'
      ],
      bestFor: ['Moving subjects in Live View', 'Quick focus confirmation', 'Event photography']
    }
  ];

  const currentMode = modes.find(m => m.id === selectedMode) || modes[0];

  const liveViewSettings = [
    { setting: 'Grid Display', options: ['Off', '3x3', '6x4'], recommended: '3x3' },
    { setting: 'Histogram', options: ['Off', 'Brightness', 'RGB'], recommended: 'Brightness' },
    { setting: 'Expo Simulation', options: ['Enable', 'Disable'], recommended: 'Enable' },
    { setting: 'Silent Shooting', options: ['Mode 1', 'Mode 2', 'Disable'], recommended: 'Mode 1' },
    { setting: 'Metering Timer', options: ['4s', '8s', '16s', '30s'], recommended: '16s' }
  ];

  const focusTechniques = [
    {
      name: 'Magnified Manual Focus',
      steps: ['Press magnify button (🔍)', 'Use 5x then 10x magnification', 'Use arrow keys to move point', 'Focus ring until sharp', 'Press again to exit'],
      tip: 'Best technique for critical sharpness on tripod'
    },
    {
      name: 'Face Detection AF',
      steps: ['Press AF mode button', 'Select Face Detection', 'Camera detects faces automatically', 'Half-press to focus on nearest face', 'Full press to capture'],
      tip: 'Great for portraits and group shots'
    },
    {
      name: 'FlexiZone Single',
      steps: ['Press AF mode button', 'Select FlexiZone-Single', 'Move focus point with arrows', 'Position over subject', 'Half-press to focus'],
      tip: 'Most versatile Live View AF mode'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📺 Live View Guide</h1>
        <p className="text-gray-400 mb-8">Master Live View shooting on Canon 550D for precise composition and video</p>

        {/* Mode Selector */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {modes.map(mode => (
            <button
              key={mode.id}
              onClick={() => setSelectedMode(mode.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedMode === mode.id
                  ? 'bg-blue-600 ring-2 ring-blue-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-3xl mb-2">{mode.icon}</div>
              <div className="font-medium">{mode.name}</div>
            </button>
          ))}
        </div>

        {/* Current Mode Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{currentMode.icon}</span>
            <div>
              <h2 className="text-2xl font-bold">{currentMode.name}</h2>
              <p className="text-gray-400">{currentMode.description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Advantages */}
            <div className="bg-green-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-green-400 mb-3">✅ Advantages</h3>
              <ul className="space-y-2">
                {currentMode.advantages.map((adv, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-green-400 mt-0.5">•</span>
                    {adv}
                  </li>
                ))}
              </ul>
            </div>

            {/* Disadvantages */}
            <div className="bg-red-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-red-400 mb-3">⚠️ Limitations</h3>
              <ul className="space-y-2">
                {currentMode.disadvantages.map((dis, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-red-400 mt-0.5">•</span>
                    {dis}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Focus Methods */}
          <div className="mt-6 bg-gray-700/50 rounded-lg p-4">
            <h3 className="font-semibold text-blue-400 mb-3">🎯 Focus Methods</h3>
            <div className="flex flex-wrap gap-2">
              {currentMode.focusMethods.map((method, i) => (
                <span key={i} className="px-3 py-1 bg-blue-900/50 rounded-full text-sm">
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Best For */}
          <div className="mt-4">
            <h3 className="font-semibold text-purple-400 mb-2">🎬 Best For</h3>
            <div className="flex flex-wrap gap-2">
              {currentMode.bestFor.map((use, i) => (
                <span key={i} className="px-3 py-1 bg-purple-900/50 rounded-full text-sm">
                  {use}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Focus Techniques */}
        <h2 className="text-2xl font-bold mb-4">🎯 Focus Techniques</h2>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {focusTechniques.map((tech, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-lg mb-3">{tech.name}</h3>
              <ol className="space-y-2 mb-4">
                {tech.steps.map((step, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">
                      {j + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="bg-yellow-900/30 rounded-lg p-3">
                <p className="text-sm text-yellow-300">💡 {tech.tip}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recommended Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Recommended Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Setting</th>
                <th className="px-4 py-3 text-left">Options</th>
                <th className="px-4 py-3 text-left">Recommended</th>
              </tr>
            </thead>
            <tbody>
              {liveViewSettings.map((setting, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-gray-800' : 'bg-gray-750'}>
                  <td className="px-4 py-3 font-medium">{setting.setting}</td>
                  <td className="px-4 py-3 text-gray-400 text-sm">{setting.options.join(' / ')}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-green-900/50 text-green-400 rounded text-sm">
                      {setting.recommended}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* How to Enable */}
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">📱 How to Enable Live View on Canon 550D</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-blue-400 mb-3">Photo Live View</h3>
              <ol className="space-y-2 text-sm">
                <li className="flex gap-2"><span className="text-blue-400">1.</span> Set Mode Dial to P, Tv, Av, M, or Scene mode</li>
                <li className="flex gap-2"><span className="text-blue-400">2.</span> Press the Live View button (red dot)</li>
                <li className="flex gap-2"><span className="text-blue-400">3.</span> Mirror flips up, LCD activates</li>
                <li className="flex gap-2"><span className="text-blue-400">4.</span> Press SET to access Quick Menu</li>
                <li className="flex gap-2"><span className="text-blue-400">5.</span> Press shutter to capture</li>
              </ol>
            </div>
            <div>
              <h3 className="font-semibold text-red-400 mb-3">Video Mode</h3>
              <ol className="space-y-2 text-sm">
                <li className="flex gap-2"><span className="text-red-400">1.</span> Turn Mode Dial to Video mode (🎬)</li>
                <li className="flex gap-2"><span className="text-red-400">2.</span> Live View activates automatically</li>
                <li className="flex gap-2"><span className="text-red-400">3.</span> Press shutter to start recording</li>
                <li className="flex gap-2"><span className="text-red-400">4.</span> Red dot appears while recording</li>
                <li className="flex gap-2"><span className="text-red-400">5.</span> Press shutter again to stop</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Battery Tips */}
        <div className="bg-yellow-900/30 border border-yellow-700 rounded-xl p-6">
          <h2 className="text-xl font-bold text-yellow-400 mb-4">🔋 Battery Conservation Tips</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <ul className="space-y-2 text-sm">
              <li>• Live View drains battery 3-4x faster than viewfinder</li>
              <li>• Carry extra LP-E8 batteries for Live View sessions</li>
              <li>• Reduce LCD brightness in Menu → Setup</li>
              <li>• Use viewfinder for composition, Live View for final shot</li>
            </ul>
            <ul className="space-y-2 text-sm">
              <li>• Disable image review or set to 2 seconds</li>
              <li>• Turn off LCD Auto Off feature wisely</li>
              <li>• Consider AC adapter for studio Live View work</li>
              <li>• ~200 shots in Live View vs ~550 with viewfinder</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
