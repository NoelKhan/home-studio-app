'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface TetherOption {
  id: string;
  name: string;
  icon: string;
  platform: string;
  price: string;
  description: string;
  features: string[];
  limitations: string[];
  setup: string[];
}

export default function TetheredPage() {
  const [selectedOption, setSelectedOption] = useState('eos-utility');

  const tetherOptions: TetherOption[] = [
    {
      id: 'eos-utility',
      name: 'Canon EOS Utility',
      icon: '📷',
      platform: 'Windows / Mac',
      price: 'Free (with camera)',
      description: 'Official Canon software for camera control and tethered shooting.',
      features: [
        'Live View on computer screen',
        'Remote shutter release',
        'Full camera settings control',
        'Direct image transfer to computer',
        'Focus point selection',
        'Time-lapse recording'
      ],
      limitations: [
        'Basic interface',
        'No overlay/guides',
        'Limited organization features',
        'Can be slow with large files'
      ],
      setup: [
        'Install Canon EOS Utility from Canon website',
        'Connect camera via USB',
        'Turn camera ON',
        'Launch EOS Utility',
        'Click "Remote Shooting"'
      ]
    },
    {
      id: 'lightroom',
      name: 'Adobe Lightroom',
      icon: '🎨',
      platform: 'Windows / Mac',
      price: '$9.99/month (subscription)',
      description: 'Professional photo management with tethered capture built in.',
      features: [
        'Tethered capture to catalog',
        'Instant preview on computer',
        'Apply presets on capture',
        'Auto-advance to next shot',
        'Professional organization',
        'Full editing suite'
      ],
      limitations: [
        'No Live View support for 550D',
        'Subscription required',
        'Resource intensive',
        'Learning curve'
      ],
      setup: [
        'Open Lightroom Classic',
        'File → Tethered Capture → Start Tethered Capture',
        'Name your session',
        'Select destination folder',
        'Connect camera via USB',
        'Start shooting!'
      ]
    },
    {
      id: 'capture-one',
      name: 'Capture One',
      icon: '🔷',
      platform: 'Windows / Mac',
      price: '$299 perpetual / $24/month',
      description: 'Industry-leading tethering for professional studio work.',
      features: [
        'Fastest tethered workflow',
        'Live View support',
        'Composition overlay tools',
        'Session-based organization',
        'Powerful editing tools',
        'Style presets'
      ],
      limitations: [
        'Expensive',
        'Steep learning curve',
        'Resource intensive',
        'Canon support via plugin'
      ],
      setup: [
        'Install Capture One',
        'Connect camera via USB',
        'Camera → Select Camera',
        'Use Camera tool panel',
        'Configure session folder'
      ]
    },
    {
      id: 'digicamcontrol',
      name: 'digiCamControl',
      icon: '🆓',
      platform: 'Windows only',
      price: 'Free (Open Source)',
      description: 'Free, powerful alternative with extensive Canon support.',
      features: [
        'Full camera control',
        'Live View with overlays',
        'Focus stacking automation',
        'Time-lapse tools',
        'Barcode/filename automation',
        'Multiple camera support'
      ],
      limitations: [
        'Windows only',
        'Community support only',
        'Less polished UI',
        'Some cameras have issues'
      ],
      setup: [
        'Download from digicamcontrol.com',
        'Install and launch',
        'Connect camera via USB',
        'Camera appears automatically',
        'Configure download folder'
      ]
    },
    {
      id: 'smart-shooter',
      name: 'Smart Shooter',
      icon: '📱',
      platform: 'Windows / Mac',
      price: '$99 one-time',
      description: 'Modern tethering with social media and workflow features.',
      features: [
        'Modern clean interface',
        'Instagram-style layouts',
        'Client viewing mode',
        'QR code sharing',
        'Slideshows',
        'AppleScript support (Mac)'
      ],
      limitations: [
        'Newer software (less mature)',
        'Fewer advanced features',
        'Limited to Canon/Nikon',
        'No Linux support'
      ],
      setup: [
        'Install Smart Shooter',
        'Connect camera via USB',
        'Select camera from list',
        'Choose destination',
        'Enable Live View if desired'
      ]
    }
  ];

  const currentOption = tetherOptions.find(o => o.id === selectedOption) || tetherOptions[0];

  const tetherBenefits = [
    { benefit: 'Larger Preview', icon: '🖥️', description: 'See images on big screen instantly' },
    { benefit: 'Client Viewing', icon: '👥', description: 'Clients see shots in real-time' },
    { benefit: 'Immediate Backup', icon: '💾', description: 'Files save directly to computer' },
    { benefit: 'Critical Focus', icon: '🔍', description: 'Zoom 100% to check sharpness' },
    { benefit: 'Remote Control', icon: '🎮', description: 'Change settings from computer' },
    { benefit: 'Organization', icon: '📁', description: 'Files organized as you shoot' }
  ];

  const hardwareNeeded = [
    { item: 'USB Cable', note: 'Mini-USB to USB-A for 550D', essential: true },
    { item: 'Long USB Cable', note: '15-25ft active extension for mobility', essential: false },
    { item: 'USB Hub', note: 'Powered hub prevents disconnects', essential: false },
    { item: 'Laptop/Computer', note: 'Positioned where you can see it', essential: true },
    { item: 'Tether Table', note: 'Holds laptop near shooting area', essential: false },
    { item: 'AC Adapter', note: 'ACK-E8 prevents battery drain', essential: false }
  ];

  const troubleshooting = [
    { problem: 'Camera not detected', solutions: ['Try different USB port', 'Restart camera', 'Reinstall drivers', 'Use original Canon USB cable'] },
    { problem: 'Disconnects during shoot', solutions: ['Use powered USB hub', 'Shorter cable', 'Disable USB sleep in OS', 'Check cable connections'] },
    { problem: 'Slow transfer', solutions: ['USB 2.0 is 550D limit', 'Shoot JPEG for speed', 'Use SSD on computer', 'Close other applications'] },
    { problem: 'Live View not working', solutions: ['Not all software supports 550D LV', 'Use EOS Utility for Live View', 'Check software compatibility'] }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔌 Tethered Shooting</h1>
        <p className="text-gray-400 mb-8">Connect your Canon 550D to computer for professional studio workflow</p>

        {/* Benefits */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {tetherBenefits.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">{item.icon}</div>
              <h3 className="font-semibold text-sm mb-1">{item.benefit}</h3>
              <p className="text-xs text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Software Options */}
        <h2 className="text-2xl font-bold mb-4">💻 Tethering Software</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          {tetherOptions.map(opt => (
            <button
              key={opt.id}
              onClick={() => setSelectedOption(opt.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedOption === opt.id
                  ? 'bg-blue-600 ring-2 ring-blue-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{opt.icon}</div>
              <div className="text-xs font-medium">{opt.name}</div>
              <div className="text-[10px] text-gray-400">{opt.price}</div>
            </button>
          ))}
        </div>

        {/* Selected Software Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center text-3xl">
              {currentOption.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentOption.name}</h2>
              <p className="text-gray-400">{currentOption.description}</p>
              <div className="flex gap-3 mt-2 text-sm">
                <span className="text-blue-400">{currentOption.platform}</span>
                <span className="text-green-400">{currentOption.price}</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Features */}
            <div className="bg-green-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-green-400 mb-3">✅ Features</h3>
              <ul className="space-y-2 text-sm">
                {currentOption.features.map((f, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-green-400">•</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Limitations */}
            <div className="bg-red-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-red-400 mb-3">⚠️ Limitations</h3>
              <ul className="space-y-2 text-sm">
                {currentOption.limitations.map((l, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-red-400">•</span>
                    {l}
                  </li>
                ))}
              </ul>
            </div>

            {/* Setup Steps */}
            <div className="md:col-span-2 bg-blue-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-3">🔧 Setup Steps</h3>
              <ol className="grid sm:grid-cols-2 gap-2">
                {currentOption.setup.map((step, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="bg-blue-600 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">{i+1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Hardware Needed */}
        <h2 className="text-2xl font-bold mb-4">🎒 Hardware Checklist</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {hardwareNeeded.map((item, i) => (
            <div key={i} className={`rounded-xl p-4 ${item.essential ? 'bg-green-900/30 border border-green-700' : 'bg-gray-800'}`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">{item.item}</h3>
                {item.essential && <span className="text-xs px-2 py-0.5 bg-green-700 rounded">Essential</span>}
              </div>
              <p className="text-sm text-gray-400">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Troubleshooting */}
        <h2 className="text-2xl font-bold mb-4">🔧 Troubleshooting</h2>
        <div className="space-y-4 mb-8">
          {troubleshooting.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400 mb-2">❓ {item.problem}</h3>
              <ul className="grid sm:grid-cols-2 gap-2">
                {item.solutions.map((sol, j) => (
                  <li key={j} className="flex gap-2 text-sm text-gray-300">
                    <span className="text-green-400">→</span>
                    {sol}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Canon 550D USB Info */}
        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">📷 Canon 550D Tethering Specs</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-900/50 rounded-lg p-4">
              <div className="text-sm text-gray-400">USB Type</div>
              <div className="font-mono text-lg text-orange-400">Mini-USB 2.0</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-4">
              <div className="text-sm text-gray-400">Transfer Speed</div>
              <div className="font-mono text-lg text-orange-400">~480 Mbps (USB 2.0)</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-4">
              <div className="text-sm text-gray-400">PTP/MTP Support</div>
              <div className="font-mono text-lg text-orange-400">Yes</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-4">
              <div className="text-sm text-gray-400">Remote Live View</div>
              <div className="font-mono text-lg text-orange-400">EOS Utility only</div>
            </div>
          </div>
          <p className="text-sm text-gray-400 mt-4">
            💡 Tip: For best results, use the original Canon USB cable. Third-party cables often cause connection issues.
          </p>
        </div>
      </main>
    </div>
  );
}
