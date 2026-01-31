'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function HistogramGuidePage() {
  const [selectedType, setSelectedType] = useState('luminosity');

  const histogramTypes = [
    { id: 'luminosity', name: 'Luminosity', icon: '📊', description: 'Overall brightness distribution' },
    { id: 'rgb', name: 'RGB', icon: '🌈', description: 'Individual color channel distribution' },
    { id: 'colors', name: 'Color Overlay', icon: '🎨', description: 'Combined view of all channels' }
  ];

  const histogramZones = [
    { zone: 'Far Left', brightness: '0-50', name: 'Pure Black / Deep Shadows', warning: 'Clipping = lost detail (crushed blacks)' },
    { zone: 'Left', brightness: '50-100', name: 'Shadows', warning: 'Important shadow detail lives here' },
    { zone: 'Center-Left', brightness: '100-150', name: 'Dark Midtones', warning: 'Skin shadows, depth' },
    { zone: 'Center', brightness: '150-200', name: 'Midtones', warning: 'Most detail usually here' },
    { zone: 'Center-Right', brightness: '200-220', name: 'Bright Midtones', warning: 'Highlights with detail' },
    { zone: 'Right', brightness: '220-250', name: 'Highlights', warning: 'Watch for overexposure' },
    { zone: 'Far Right', brightness: '250-255', name: 'Pure White / Blown', warning: 'Clipping = lost detail (blown highlights)' }
  ];

  const commonPatterns = [
    {
      name: 'Well-Exposed',
      visual: '▁▂▄▆█▆▄▂▁',
      description: 'Bell curve centered in middle',
      meaning: 'Good exposure, full tonal range',
      action: 'No correction needed'
    },
    {
      name: 'Underexposed',
      visual: '█▆▄▂▁▁▁▁▁',
      description: 'Data bunched on left side',
      meaning: 'Too dark, shadow clipping risk',
      action: 'Increase exposure, open shadows'
    },
    {
      name: 'Overexposed',
      visual: '▁▁▁▁▁▂▄▆█',
      description: 'Data bunched on right side',
      meaning: 'Too bright, highlight clipping',
      action: 'Decrease exposure, recover highlights'
    },
    {
      name: 'High Contrast',
      visual: '█▄▁▁▁▁▁▄█',
      description: 'Peaks at both ends, gap in middle',
      meaning: 'Very contrasty scene',
      action: 'May need HDR or fill flash'
    },
    {
      name: 'Low Contrast',
      visual: '▁▁▂▄▄▄▂▁▁',
      description: 'Narrow spike in middle',
      meaning: 'Flat, lacking punch',
      action: 'Add contrast in post'
    },
    {
      name: 'High Key',
      visual: '▁▁▁▂▄▆█▆▄',
      description: 'Mostly right side (bright)',
      meaning: 'Intentionally bright/airy',
      action: 'Normal for high-key style'
    },
    {
      name: 'Low Key',
      visual: '▄▆█▆▄▂▁▁▁',
      description: 'Mostly left side (dark)',
      meaning: 'Intentionally dark/moody',
      action: 'Normal for low-key style'
    }
  ];

  const rgbChannels = [
    { channel: 'Red', color: 'text-red-500', clipping: 'Skin tones, sunsets blow out', recovery: 'Hard to recover red channel' },
    { channel: 'Green', color: 'text-green-500', clipping: 'Foliage, grass oversaturates', recovery: 'Most detail info here' },
    { channel: 'Blue', color: 'text-blue-500', clipping: 'Skies blow out easily', recovery: 'Often loses detail first' }
  ];

  const exposureToRight = [
    { step: 1, action: 'Check histogram after shot', detail: 'Enable histogram display in playback' },
    { step: 2, action: 'Push exposure until highlights touch right', detail: 'But don\'t clip (no blinkies)' },
    { step: 3, action: 'Use highlight alert ("blinkies")', detail: 'Flashing areas = clipped' },
    { step: 4, action: 'Pull exposure back slightly', detail: 'Leave small gap on right' },
    { step: 5, action: 'Adjust in post', detail: 'Lower exposure, lift shadows = less noise' }
  ];

  const canon550dHistogram = {
    access: [
      { method: 'Playback', steps: 'Take photo → Press DISP → Cycle to histogram view' },
      { method: 'Live View', steps: 'Live View button → INFO → Shows live histogram' },
      { method: 'Highlight Alert', steps: 'Menu → Playback → Highlight Alert → Enable' }
    ],
    tips: [
      'Small LCD histogram is rough guide - verify in post',
      'Highlight alert (blinkies) more accurate than histogram',
      'RGB histogram not available in-camera - use luminosity',
      'Check histogram after each major lighting change'
    ]
  };

  const practiceScenarios = [
    { scene: 'Snow/Beach', challenge: 'Camera underexposes (sees too much white)', fix: '+1 to +2 EV compensation' },
    { scene: 'Black Cat/Dark Scene', challenge: 'Camera overexposes (sees too much black)', fix: '-1 to -2 EV compensation' },
    { scene: 'Backlit Subject', challenge: 'Subject too dark, background blown', fix: 'Expose for subject, let background blow' },
    { scene: 'High Contrast', challenge: 'Can\'t fit full range', fix: 'HDR bracket, fill flash, or choose what to sacrifice' },
    { scene: 'Night Scene', challenge: 'Mostly dark with bright lights', fix: 'Expose for highlights, accept dark areas' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📊 Histogram Guide</h1>
        <p className="text-gray-400 mb-8">Master exposure by reading the graph that never lies</p>

        {/* What is a Histogram */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">📈 What is a Histogram?</h2>
          <p className="text-gray-300 mb-4">
            A histogram is a graph showing the distribution of brightness values in your image. 
            The horizontal axis represents brightness (black on left, white on right), and the 
            vertical axis shows how many pixels exist at each brightness level.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {histogramTypes.map(type => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`p-4 rounded-lg text-center transition-all ${
                  selectedType === type.id
                    ? 'bg-blue-600 ring-2 ring-blue-400'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <div className="text-2xl mb-1">{type.icon}</div>
                <div className="font-medium">{type.name}</div>
                <div className="text-xs text-gray-400">{type.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Histogram Zones */}
        <h2 className="text-2xl font-bold mb-4">🎚️ Understanding the Zones</h2>
        <div className="bg-gray-800 rounded-xl p-6 mb-8 overflow-x-auto">
          <div className="flex gap-1 mb-4 min-w-[600px]">
            {histogramZones.map((zone, i) => (
              <div 
                key={i} 
                className="flex-1 h-8 rounded"
                style={{ 
                  backgroundColor: `rgb(${Math.round((i / 6) * 255)}, ${Math.round((i / 6) * 255)}, ${Math.round((i / 6) * 255)})` 
                }}
              />
            ))}
          </div>
          <div className="space-y-2">
            {histogramZones.map((zone, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 text-sm items-center">
                <span className="font-medium">{zone.zone}</span>
                <span className="font-mono text-blue-400">{zone.brightness}</span>
                <span className="text-gray-300">{zone.name}</span>
                <span className="text-yellow-400 text-xs">{zone.warning}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Common Patterns */}
        <h2 className="text-2xl font-bold mb-4">📉 Common Histogram Patterns</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          {commonPatterns.map((pattern, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">{pattern.name}</h3>
              </div>
              <div className="font-mono text-2xl mb-2 text-center tracking-tighter text-blue-400">
                {pattern.visual}
              </div>
              <p className="text-xs text-gray-400 mb-1">{pattern.description}</p>
              <p className="text-xs text-gray-300 mb-2">{pattern.meaning}</p>
              <p className="text-xs text-green-400">→ {pattern.action}</p>
            </div>
          ))}
        </div>

        {/* RGB Channels */}
        {selectedType === 'rgb' && (
          <>
            <h2 className="text-2xl font-bold mb-4">🌈 RGB Channel Details</h2>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {rgbChannels.map((ch, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4">
                  <h3 className={`font-semibold text-lg ${ch.color} mb-2`}>{ch.channel} Channel</h3>
                  <p className="text-sm text-gray-400 mb-2"><strong>Clipping issue:</strong> {ch.clipping}</p>
                  <p className="text-sm text-gray-400"><strong>Recovery:</strong> {ch.recovery}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Expose to the Right */}
        <h2 className="text-2xl font-bold mb-4">➡️ Expose to the Right (ETTR)</h2>
        <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 rounded-xl p-6 mb-8">
          <p className="text-gray-300 mb-4">
            ETTR is a technique where you push exposure as bright as possible without clipping highlights. 
            This captures more light data, resulting in cleaner shadows when you adjust in post.
          </p>
          <div className="grid sm:grid-cols-5 gap-4">
            {exposureToRight.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center mx-auto mb-2 font-bold">
                  {step.step}
                </div>
                <div className="font-medium text-sm">{step.action}</div>
                <div className="text-xs text-gray-400 mt-1">{step.detail}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-yellow-900/30 rounded-lg">
            <p className="text-sm text-yellow-400">⚠️ ETTR works best with RAW files. JPEG has less flexibility for adjustment.</p>
          </div>
        </div>

        {/* Canon 550D Histogram */}
        <h2 className="text-2xl font-bold mb-4">📷 Canon 550D Histogram Access</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold text-blue-400 mb-4">How to View</h3>
            <div className="space-y-3">
              {canon550dHistogram.access.map((item, i) => (
                <div key={i}>
                  <span className="font-medium">{item.method}: </span>
                  <span className="text-gray-400 text-sm">{item.steps}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold text-yellow-400 mb-4">550D Tips</h3>
            <ul className="space-y-2 text-sm">
              {canon550dHistogram.tips.map((tip, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-yellow-400">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Practice Scenarios */}
        <h2 className="text-2xl font-bold mb-4">🎯 Tricky Exposure Scenarios</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {practiceScenarios.map((scenario, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-2">{scenario.scene}</h3>
              <p className="text-sm text-red-400 mb-2">❌ {scenario.challenge}</p>
              <p className="text-sm text-green-400">✓ {scenario.fix}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
