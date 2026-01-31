'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface CustomFunction {
  id: string;
  name: string;
  cfnNumber: string;
  options: { value: number; label: string; description: string }[];
  defaultValue: number;
  recommendedValue: number;
  category: string;
}

export default function CustomFunctionsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Functions', icon: '📋' },
    { id: 'exposure', name: 'Exposure', icon: '☀️' },
    { id: 'autofocus', name: 'Autofocus', icon: '🎯' },
    { id: 'operation', name: 'Operation', icon: '⚙️' },
    { id: 'other', name: 'Other', icon: '🔧' }
  ];

  const customFunctions: CustomFunction[] = [
    {
      id: 'cfn1',
      name: 'Exposure Level Increments',
      cfnNumber: 'C.Fn I-1',
      category: 'exposure',
      defaultValue: 0,
      recommendedValue: 0,
      options: [
        { value: 0, label: '1/3-stop', description: 'Finer exposure control, standard setting' },
        { value: 1, label: '1/2-stop', description: 'Larger increments, faster adjustment' }
      ]
    },
    {
      id: 'cfn2',
      name: 'ISO Expansion',
      cfnNumber: 'C.Fn I-2',
      category: 'exposure',
      defaultValue: 0,
      recommendedValue: 1,
      options: [
        { value: 0, label: 'Off', description: 'ISO range 100-6400' },
        { value: 1, label: 'On', description: 'Adds H (12800) option - more noise but useful in emergencies' }
      ]
    },
    {
      id: 'cfn3',
      name: 'Flash Sync Speed in Av Mode',
      cfnNumber: 'C.Fn I-3',
      category: 'exposure',
      defaultValue: 0,
      recommendedValue: 0,
      options: [
        { value: 0, label: 'Auto', description: 'Camera selects sync speed automatically (1/60 - 1/200)' },
        { value: 1, label: '1/200 Fixed', description: 'Always uses max sync speed - good for overpowering ambient' }
      ]
    },
    {
      id: 'cfn4',
      name: 'Long Exposure Noise Reduction',
      cfnNumber: 'C.Fn II-1',
      category: 'exposure',
      defaultValue: 0,
      recommendedValue: 1,
      options: [
        { value: 0, label: 'Off', description: 'No dark frame subtraction' },
        { value: 1, label: 'Auto', description: 'Applies NR when noise detected (exposures 1s+)' },
        { value: 2, label: 'On', description: 'Always applies NR to exposures 1s+ (doubles capture time)' }
      ]
    },
    {
      id: 'cfn5',
      name: 'High ISO Noise Reduction',
      cfnNumber: 'C.Fn II-2',
      category: 'exposure',
      defaultValue: 0,
      recommendedValue: 1,
      options: [
        { value: 0, label: 'Standard', description: 'Moderate NR applied at high ISO' },
        { value: 1, label: 'Low', description: 'Less NR, preserves more detail' },
        { value: 2, label: 'Strong', description: 'Aggressive NR, may lose fine detail' },
        { value: 3, label: 'Disable', description: 'No NR - maximum detail, maximum noise' }
      ]
    },
    {
      id: 'cfn6',
      name: 'Highlight Tone Priority',
      cfnNumber: 'C.Fn II-3',
      category: 'exposure',
      defaultValue: 0,
      recommendedValue: 0,
      options: [
        { value: 0, label: 'Disable', description: 'Normal dynamic range, ISO 100-6400 available' },
        { value: 1, label: 'Enable', description: 'Better highlight recovery but ISO starts at 200, "D+" shows' }
      ]
    },
    {
      id: 'cfn7',
      name: 'AF-Assist Beam Firing',
      cfnNumber: 'C.Fn III-1',
      category: 'autofocus',
      defaultValue: 0,
      recommendedValue: 0,
      options: [
        { value: 0, label: 'Enable', description: 'Built-in flash or Speedlite emits AF assist beam' },
        { value: 1, label: 'Disable', description: 'No AF assist - useful for wildlife/events where beam disturbs' },
        { value: 2, label: 'Only External Flash', description: 'Only Speedlite fires assist beam, not built-in' }
      ]
    },
    {
      id: 'cfn8',
      name: 'Mirror Lockup',
      cfnNumber: 'C.Fn III-2',
      category: 'operation',
      defaultValue: 0,
      recommendedValue: 0,
      options: [
        { value: 0, label: 'Disable', description: 'Normal operation - one press fires' },
        { value: 1, label: 'Enable', description: 'First press locks mirror, second press fires shutter' }
      ]
    },
    {
      id: 'cfn9',
      name: 'Shutter/AE Lock Button',
      cfnNumber: 'C.Fn IV-1',
      category: 'operation',
      defaultValue: 0,
      recommendedValue: 1,
      options: [
        { value: 0, label: 'AF/AE Lock', description: '* button locks exposure, shutter half-press focuses' },
        { value: 1, label: 'AE Lock/AF', description: '* button focuses (back-button focus), shutter only fires' },
        { value: 2, label: 'AF/AF Lock', description: '* button locks focus point, shutter focuses' },
        { value: 3, label: 'AE/AF', description: '* button starts metering, shutter focuses' }
      ]
    },
    {
      id: 'cfn10',
      name: 'SET Button Function',
      cfnNumber: 'C.Fn IV-2',
      category: 'operation',
      defaultValue: 0,
      recommendedValue: 4,
      options: [
        { value: 0, label: 'Normal', description: 'Confirms menu selections only' },
        { value: 1, label: 'Image Quality', description: 'Quick access to image quality settings' },
        { value: 2, label: 'Flash Exp Comp', description: 'Quick flash compensation adjustment' },
        { value: 3, label: 'LCD Monitor', description: 'Turns LCD on/off' },
        { value: 4, label: 'Menu Display', description: 'Quick menu access during shooting' }
      ]
    },
    {
      id: 'cfn11',
      name: 'LCD Off/On Button',
      cfnNumber: 'C.Fn IV-3',
      category: 'operation',
      defaultValue: 0,
      recommendedValue: 0,
      options: [
        { value: 0, label: 'Shutter Remains On', description: 'LCD stays on when shutter half-pressed' },
        { value: 1, label: 'Shutter Turns Off', description: 'LCD turns off when focusing - saves battery' }
      ]
    },
    {
      id: 'cfn12',
      name: 'Add Original Decision Data',
      cfnNumber: 'C.Fn IV-4',
      category: 'other',
      defaultValue: 0,
      recommendedValue: 0,
      options: [
        { value: 0, label: 'Off', description: 'No verification data added' },
        { value: 1, label: 'On', description: 'Adds data for Canon Original Data Security Kit' }
      ]
    }
  ];

  const filteredFunctions = selectedCategory === 'all' 
    ? customFunctions 
    : customFunctions.filter(cf => cf.category === selectedCategory);

  const presets = [
    {
      name: 'Studio Portrait',
      icon: '👤',
      settings: [
        { cfn: 'C.Fn I-1', value: '1/3-stop' },
        { cfn: 'C.Fn I-3', value: 'Auto' },
        { cfn: 'C.Fn II-2', value: 'Standard' },
        { cfn: 'C.Fn IV-1', value: 'AE Lock/AF' }
      ]
    },
    {
      name: 'Landscape',
      icon: '🏔️',
      settings: [
        { cfn: 'C.Fn II-1', value: 'Auto' },
        { cfn: 'C.Fn II-3', value: 'Disable' },
        { cfn: 'C.Fn III-2', value: 'Enable' },
        { cfn: 'C.Fn IV-1', value: 'AF/AE Lock' }
      ]
    },
    {
      name: 'Sports/Action',
      icon: '🏃',
      settings: [
        { cfn: 'C.Fn I-1', value: '1/3-stop' },
        { cfn: 'C.Fn I-2', value: 'On' },
        { cfn: 'C.Fn II-2', value: 'Low' },
        { cfn: 'C.Fn IV-1', value: 'AE Lock/AF' }
      ]
    },
    {
      name: 'Night/Astro',
      icon: '🌙',
      settings: [
        { cfn: 'C.Fn I-2', value: 'On' },
        { cfn: 'C.Fn II-1', value: 'On' },
        { cfn: 'C.Fn III-1', value: 'Disable' },
        { cfn: 'C.Fn III-2', value: 'Enable' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚙️ Custom Functions (C.Fn)</h1>
        <p className="text-gray-400 mb-8">Complete Canon 550D Custom Function reference for advanced control</p>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Quick Presets */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">🎯 Quick Presets</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {presets.map((preset, i) => (
              <div key={i} className="bg-gray-800 rounded-xl p-4 hover:bg-gray-750 transition-all">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{preset.icon}</span>
                  <h3 className="font-semibold">{preset.name}</h3>
                </div>
                <div className="space-y-1">
                  {preset.settings.map((s, j) => (
                    <div key={j} className="flex justify-between text-sm">
                      <span className="text-gray-400">{s.cfn}</span>
                      <span className="text-blue-400">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Functions List */}
        <div className="space-y-4">
          {filteredFunctions.map(cf => (
            <div key={cf.id} className="bg-gray-800 rounded-xl p-5">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-blue-900 text-blue-300 rounded-lg font-mono text-sm">
                  {cf.cfnNumber}
                </span>
                <h3 className="text-lg font-semibold">{cf.name}</h3>
                <span className={`px-2 py-0.5 rounded text-xs ${
                  cf.category === 'exposure' ? 'bg-yellow-900/50 text-yellow-400' :
                  cf.category === 'autofocus' ? 'bg-green-900/50 text-green-400' :
                  cf.category === 'operation' ? 'bg-purple-900/50 text-purple-400' :
                  'bg-gray-700 text-gray-400'
                }`}>
                  {cf.category}
                </span>
              </div>

              <div className="space-y-2">
                {cf.options.map(opt => (
                  <div 
                    key={opt.value}
                    className={`flex items-start gap-3 p-3 rounded-lg ${
                      opt.value === cf.recommendedValue 
                        ? 'bg-green-900/30 border border-green-700' 
                        : 'bg-gray-700/50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      opt.value === cf.recommendedValue ? 'bg-green-600' : 'bg-gray-600'
                    }`}>
                      {opt.value}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{opt.label}</span>
                        {opt.value === cf.defaultValue && (
                          <span className="text-xs px-2 py-0.5 bg-gray-600 rounded">Default</span>
                        )}
                        {opt.value === cf.recommendedValue && (
                          <span className="text-xs px-2 py-0.5 bg-green-700 rounded">Recommended</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-400 mt-1">{opt.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* How to Access */}
        <div className="mt-8 bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">📱 How to Access Custom Functions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <ol className="space-y-3">
              <li className="flex gap-3 items-start">
                <span className="bg-orange-600 rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">1</span>
                <span>Press the <strong>MENU</strong> button</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="bg-orange-600 rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">2</span>
                <span>Navigate to the <strong>orange wrench</strong> tab (Set-up menu)</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="bg-orange-600 rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">3</span>
                <span>Select <strong>Custom Functions (C.Fn)</strong></span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="bg-orange-600 rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">4</span>
                <span>Use left/right to navigate between functions</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="bg-orange-600 rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">5</span>
                <span>Press SET to change the value, then SET again to confirm</span>
              </li>
            </ol>
            <div className="bg-gray-900/50 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-400 mb-2">⚠️ Important Notes</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• C.Fn settings only available in P, Tv, Av, M modes</li>
                <li>• Scene modes (Portrait, Landscape, etc.) ignore C.Fn</li>
                <li>• Clear All C.Fn resets everything to defaults</li>
                <li>• Some C.Fn may affect battery life</li>
                <li>• Back-button focus (C.Fn IV-1: Option 1) is highly recommended</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
