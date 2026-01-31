'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface PictureStyle {
  id: string;
  name: string;
  icon: string;
  description: string;
  defaults: {
    sharpness: number;
    contrast: number;
    saturation: number;
    colorTone: number;
  };
  characteristics: string[];
  bestFor: string[];
  adjustmentTips: string;
}

export default function PictureStylesPage() {
  const [selectedStyle, setSelectedStyle] = useState('standard');
  const [customSettings, setCustomSettings] = useState({
    sharpness: 3,
    contrast: 0,
    saturation: 0,
    colorTone: 0
  });

  const pictureStyles: PictureStyle[] = [
    {
      id: 'standard',
      name: 'Standard',
      icon: '📷',
      description: 'Balanced processing suitable for most subjects. Good starting point.',
      defaults: { sharpness: 3, contrast: 0, saturation: 0, colorTone: 0 },
      characteristics: ['Natural colors', 'Moderate sharpening', 'Balanced contrast', 'Versatile'],
      bestFor: ['General photography', 'Events', 'Travel', 'Everyday shots'],
      adjustmentTips: 'Reduce sharpness to 2 if you plan to post-process. Increase saturation +1 for more pop.'
    },
    {
      id: 'portrait',
      name: 'Portrait',
      icon: '👤',
      description: 'Optimized for skin tones with reduced sharpening for softer look.',
      defaults: { sharpness: 2, contrast: 0, saturation: 0, colorTone: 0 },
      characteristics: ['Softer sharpening', 'Pleasing skin tones', 'Reduced texture emphasis', 'Warm tones'],
      bestFor: ['Portraits', 'Fashion', 'Beauty', 'Headshots'],
      adjustmentTips: 'Adjust Color Tone -1 for warmer skin, +1 for cooler. Keep sharpness low (1-2).'
    },
    {
      id: 'landscape',
      name: 'Landscape',
      icon: '🏔️',
      description: 'Vivid blues and greens with enhanced sharpness for scenic shots.',
      defaults: { sharpness: 4, contrast: 0, saturation: 0, colorTone: 0 },
      characteristics: ['Vivid greens & blues', 'Higher sharpness', 'Enhanced saturation', 'Punchy colors'],
      bestFor: ['Landscapes', 'Nature', 'Architecture', 'Cityscapes'],
      adjustmentTips: 'Increase saturation +1 or +2 for more impact. Be careful of over-sharpening foliage.'
    },
    {
      id: 'neutral',
      name: 'Neutral',
      icon: '⚪',
      description: 'Minimal processing for maximum post-processing flexibility.',
      defaults: { sharpness: 0, contrast: 0, saturation: 0, colorTone: 0 },
      characteristics: ['Flat/muted colors', 'No sharpening', 'Low contrast', 'Maximum editing flexibility'],
      bestFor: ['Post-processing workflow', 'RAW+JPEG shooters', 'Professional editing'],
      adjustmentTips: 'Use as-is for maximum flexibility. This is the closest to RAW in JPEG.'
    },
    {
      id: 'faithful',
      name: 'Faithful',
      icon: '🎨',
      description: 'Accurate color reproduction under daylight (5200K). Good for products.',
      defaults: { sharpness: 0, contrast: 0, saturation: 0, colorTone: 0 },
      characteristics: ['Color accurate at 5200K', 'No sharpening', 'True-to-life colors', 'Professional accuracy'],
      bestFor: ['Product photography', 'Art reproduction', 'Scientific documentation', 'Color-critical work'],
      adjustmentTips: 'Best results with proper white balance. Use gray card for accuracy.'
    },
    {
      id: 'monochrome',
      name: 'Monochrome',
      icon: '⚫',
      description: 'Black and white output with filter and toning effects.',
      defaults: { sharpness: 3, contrast: 0, saturation: 0, colorTone: 0 },
      characteristics: ['Black & white', 'Filter effects available', 'Toning options', 'Classic look'],
      bestFor: ['Fine art', 'Street photography', 'Portraits', 'Architecture', 'Drama'],
      adjustmentTips: 'Use Yellow filter for better skies. Increase contrast +1 or +2 for more impact.'
    }
  ];

  const currentStyle = pictureStyles.find(s => s.id === selectedStyle) || pictureStyles[0];

  const filterEffects = [
    { name: 'None', description: 'Standard B&W conversion', effect: 'Neutral' },
    { name: 'Yellow', description: 'Slightly darkens blue sky', effect: 'Natural look' },
    { name: 'Orange', description: 'Darkens blue sky more, lightens skin', effect: 'Landscape friendly' },
    { name: 'Red', description: 'Dramatically darkens blue sky', effect: 'High contrast drama' },
    { name: 'Green', description: 'Lightens foliage', effect: 'Nature/portrait' }
  ];

  const toningEffects = [
    { name: 'None', color: '#666', description: 'Pure B&W' },
    { name: 'Sepia', color: '#8B4513', description: 'Warm brown vintage' },
    { name: 'Blue', color: '#4169E1', description: 'Cool tone' },
    { name: 'Purple', color: '#8B008B', description: 'Creative tint' },
    { name: 'Green', color: '#228B22', description: 'Unique look' }
  ];

  const parameterExplanations = [
    {
      name: 'Sharpness',
      range: '0-7',
      icon: '🔪',
      low: 'Softer, less edge detail',
      high: 'Crisper edges, more defined textures',
      warning: 'Too high can create halos and artifacts'
    },
    {
      name: 'Contrast',
      range: '-4 to +4',
      icon: '◐',
      low: 'Flatter, more shadow/highlight detail',
      high: 'Punchier, deeper blacks, brighter whites',
      warning: 'High contrast can clip highlights/shadows'
    },
    {
      name: 'Saturation',
      range: '-4 to +4',
      icon: '🌈',
      low: 'Muted, desaturated colors',
      high: 'Vivid, intense colors',
      warning: 'Too high can cause color clipping'
    },
    {
      name: 'Color Tone',
      range: '-4 to +4',
      icon: '🎭',
      low: 'Redder skin tones',
      high: 'Yellower skin tones',
      warning: 'Mainly affects skin tones in portraits'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Picture Styles</h1>
        <p className="text-gray-400 mb-8">Canon 550D in-camera processing presets for different looks</p>

        {/* Style Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {pictureStyles.map(style => (
            <button
              key={style.id}
              onClick={() => setSelectedStyle(style.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedStyle === style.id
                  ? 'bg-blue-600 ring-2 ring-blue-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{style.icon}</div>
              <div className="text-sm font-medium">{style.name}</div>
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
            </div>
          </div>

          {/* Default Parameters */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {Object.entries(currentStyle.defaults).map(([key, value]) => (
              <div key={key} className="bg-gray-700 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-400 capitalize mb-1">{key.replace(/([A-Z])/g, ' $1')}</div>
                <div className="text-xl font-bold text-blue-400">
                  {key === 'sharpness' ? value : (value >= 0 ? '+' : '') + value}
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Characteristics */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-purple-400 mb-3">✨ Characteristics</h3>
              <div className="flex flex-wrap gap-2">
                {currentStyle.characteristics.map((char, i) => (
                  <span key={i} className="px-3 py-1 bg-purple-900/50 rounded-full text-sm">
                    {char}
                  </span>
                ))}
              </div>
            </div>

            {/* Best For */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-green-400 mb-3">📸 Best For</h3>
              <div className="flex flex-wrap gap-2">
                {currentStyle.bestFor.map((use, i) => (
                  <span key={i} className="px-3 py-1 bg-green-900/50 rounded-full text-sm">
                    {use}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Adjustment Tips */}
          <div className="mt-4 bg-yellow-900/30 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-400 mb-2">💡 Adjustment Tips</h3>
            <p className="text-sm text-gray-300">{currentStyle.adjustmentTips}</p>
          </div>
        </div>

        {/* Parameter Explanations */}
        <h2 className="text-2xl font-bold mb-4">📊 Parameter Guide</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {parameterExplanations.map((param, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{param.icon}</span>
                <div>
                  <h3 className="font-semibold">{param.name}</h3>
                  <span className="text-sm text-gray-400">Range: {param.range}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-blue-900/30 rounded-lg p-3">
                  <div className="text-blue-400 text-xs mb-1">Low Values</div>
                  <p className="text-gray-300">{param.low}</p>
                </div>
                <div className="bg-orange-900/30 rounded-lg p-3">
                  <div className="text-orange-400 text-xs mb-1">High Values</div>
                  <p className="text-gray-300">{param.high}</p>
                </div>
              </div>
              <p className="text-xs text-yellow-400 mt-2">⚠️ {param.warning}</p>
            </div>
          ))}
        </div>

        {/* Monochrome Special Features */}
        {selectedStyle === 'monochrome' && (
          <div className="bg-gray-800 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">⚫ Monochrome Special Features</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Filter Effects */}
              <div>
                <h3 className="font-semibold text-blue-400 mb-3">🔵 Filter Effects</h3>
                <div className="space-y-2">
                  {filterEffects.map((filter, i) => (
                    <div key={i} className="bg-gray-700/50 rounded-lg p-3 flex justify-between items-center">
                      <div>
                        <span className="font-medium">{filter.name}</span>
                        <p className="text-xs text-gray-400">{filter.description}</p>
                      </div>
                      <span className="text-xs text-blue-400">{filter.effect}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Toning Effects */}
              <div>
                <h3 className="font-semibold text-purple-400 mb-3">🎨 Toning Effects</h3>
                <div className="space-y-2">
                  {toningEffects.map((tone, i) => (
                    <div key={i} className="bg-gray-700/50 rounded-lg p-3 flex items-center gap-3">
                      <div 
                        className="w-8 h-8 rounded-full border-2 border-white"
                        style={{ backgroundColor: tone.color }}
                      />
                      <div>
                        <span className="font-medium">{tone.name}</span>
                        <p className="text-xs text-gray-400">{tone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Custom Style Simulator */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">🎛️ Custom Style Simulator</h2>
          <p className="text-gray-400 text-sm mb-4">Adjust parameters to see your custom settings</p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Sharpness (0-7)</label>
              <input
                type="range"
                min="0"
                max="7"
                value={customSettings.sharpness}
                onChange={(e) => setCustomSettings({...customSettings, sharpness: parseInt(e.target.value)})}
                className="w-full"
              />
              <div className="text-center text-lg font-bold text-blue-400">{customSettings.sharpness}</div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Contrast (-4 to +4)</label>
              <input
                type="range"
                min="-4"
                max="4"
                value={customSettings.contrast}
                onChange={(e) => setCustomSettings({...customSettings, contrast: parseInt(e.target.value)})}
                className="w-full"
              />
              <div className="text-center text-lg font-bold text-blue-400">
                {customSettings.contrast >= 0 ? '+' : ''}{customSettings.contrast}
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Saturation (-4 to +4)</label>
              <input
                type="range"
                min="-4"
                max="4"
                value={customSettings.saturation}
                onChange={(e) => setCustomSettings({...customSettings, saturation: parseInt(e.target.value)})}
                className="w-full"
              />
              <div className="text-center text-lg font-bold text-blue-400">
                {customSettings.saturation >= 0 ? '+' : ''}{customSettings.saturation}
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Color Tone (-4 to +4)</label>
              <input
                type="range"
                min="-4"
                max="4"
                value={customSettings.colorTone}
                onChange={(e) => setCustomSettings({...customSettings, colorTone: parseInt(e.target.value)})}
                className="w-full"
              />
              <div className="text-center text-lg font-bold text-blue-400">
                {customSettings.colorTone >= 0 ? '+' : ''}{customSettings.colorTone}
              </div>
            </div>
          </div>
        </div>

        {/* How to Access */}
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">📱 How to Change Picture Style</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-blue-400 mb-3">Quick Access</h3>
              <ol className="space-y-2 text-sm">
                <li className="flex gap-2"><span className="text-blue-400">1.</span> Press the Picture Style button (or press down on dial)</li>
                <li className="flex gap-2"><span className="text-blue-400">2.</span> Use arrows to select style</li>
                <li className="flex gap-2"><span className="text-blue-400">3.</span> Press SET to confirm</li>
              </ol>
            </div>
            <div>
              <h3 className="font-semibold text-purple-400 mb-3">Detailed Adjustment</h3>
              <ol className="space-y-2 text-sm">
                <li className="flex gap-2"><span className="text-purple-400">1.</span> MENU → Camera tab (red) → Picture Style</li>
                <li className="flex gap-2"><span className="text-purple-400">2.</span> Select style, press INFO button</li>
                <li className="flex gap-2"><span className="text-purple-400">3.</span> Adjust individual parameters</li>
                <li className="flex gap-2"><span className="text-purple-400">4.</span> Press SET to save</li>
              </ol>
            </div>
          </div>
          <p className="text-sm text-gray-400 mt-4">💡 Picture Styles only affect JPEG. RAW files contain all data for later processing.</p>
        </div>
      </main>
    </div>
  );
}
