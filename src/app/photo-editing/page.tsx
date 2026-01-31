'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoEditingPage() {
  const editingSoftware = [
    { software: 'Adobe Lightroom', type: 'RAW + Organization', cost: '$10/mo', best: 'Most photographers' },
    { software: 'Adobe Photoshop', type: 'Advanced editing', cost: '$10/mo (w/LR)', best: 'Composites, retouching' },
    { software: 'Capture One', type: 'RAW processing', cost: '$24/mo or $299', best: 'Color precision' },
    { software: 'DxO PhotoLab', type: 'RAW + AI denoise', cost: '$139-219', best: 'Noise reduction' },
    { software: 'Affinity Photo', type: 'Full editor', cost: '$70 one-time', best: 'Budget Photoshop alt' },
    { software: 'Darktable', type: 'RAW processing', cost: 'Free', best: 'Open source option' }
  ];

  const basicAdjustments = [
    { adjustment: 'Exposure', what: 'Overall brightness', first: true },
    { adjustment: 'Contrast', what: 'Difference between lights/darks', first: true },
    { adjustment: 'Highlights', what: 'Bright area recovery', first: true },
    { adjustment: 'Shadows', what: 'Dark area detail', first: true },
    { adjustment: 'Whites', what: 'Brightest point', first: false },
    { adjustment: 'Blacks', what: 'Darkest point', first: false },
    { adjustment: 'Clarity', what: 'Midtone contrast/texture', first: false },
    { adjustment: 'Vibrance', what: 'Saturation (smart)', first: false }
  ];

  const editingWorkflow = [
    { step: 1, action: 'Import and cull images' },
    { step: 2, action: 'Apply lens corrections' },
    { step: 3, action: 'Crop and straighten' },
    { step: 4, action: 'White balance adjustment' },
    { step: 5, action: 'Exposure and tone' },
    { step: 6, action: 'Color adjustments (HSL)' },
    { step: 7, action: 'Local adjustments (masks)' },
    { step: 8, action: 'Sharpening and noise' },
    { step: 9, action: 'Export at appropriate settings' }
  ];

  const advancedTechniques = [
    { technique: 'Luminosity Masking', use: 'Selective tonal adjustments' },
    { technique: 'Frequency Separation', use: 'Skin retouching' },
    { technique: 'Dodge & Burn', use: 'Sculpting light' },
    { technique: 'Color Grading', use: 'Mood and style' },
    { technique: 'Focus Stacking', use: 'Extended DOF' },
    { technique: 'HDR Merge', use: 'High dynamic range' },
    { technique: 'Panorama Stitching', use: 'Wide views' }
  ];

  const timeSavingTips = [
    'Create and use presets',
    'Batch edit similar images',
    'Use sync across images',
    'Learn keyboard shortcuts',
    'Create import presets',
    'Use smart collections',
    'Auto-sync during import',
    'Use virtual copies to test'
  ];

  const exportSettings = [
    { use: 'Web/Social', format: 'JPEG', quality: '70-85%', size: '2048px long edge', colorspace: 'sRGB' },
    { use: 'Print', format: 'TIFF/JPEG', quality: '100%/95%', size: 'Full resolution', colorspace: 'Adobe RGB' },
    { use: 'Client Delivery', format: 'JPEG', quality: '90-100%', size: 'Full or 4000px', colorspace: 'sRGB' },
    { use: 'Archive', format: 'TIFF/DNG', quality: 'Lossless', size: 'Full resolution', colorspace: 'ProPhoto RGB' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Photo Editing Guide</h1>
        <p className="text-gray-400 mb-8">Master post-processing fundamentals and techniques</p>

        <h2 className="text-2xl font-bold mb-4">💻 Editing Software</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {editingSoftware.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-blue-400">{s.software}</h3>
                <span className="text-green-400 text-xs">{s.cost}</span>
              </div>
              <p className="text-sm text-gray-400">{s.type}</p>
              <p className="text-xs text-yellow-400 mt-1">Best: {s.best}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎚️ Basic Adjustments</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {basicAdjustments.map((a, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-purple-400">{a.adjustment}</h3>
                {a.first && <span className="text-green-400 text-xs">Priority</span>}
              </div>
              <p className="text-sm text-gray-400">{a.what}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📋 Editing Workflow</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {editingWorkflow.map((s) => (
            <div key={s.step} className="bg-gray-800 rounded-xl p-3 flex-1 min-w-[140px]">
              <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xs mb-2">{s.step}</div>
              <p className="text-xs">{s.action}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📤 Export Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-5 gap-2 p-3 bg-gray-700 font-semibold text-xs">
            <div>Use</div><div>Format</div><div>Quality</div><div>Size</div><div>Color</div>
          </div>
          {exportSettings.map((e, i) => (
            <div key={i} className="grid grid-cols-5 gap-2 p-3 border-t border-gray-700 text-xs">
              <div className="text-yellow-400">{e.use}</div>
              <div className="text-blue-400">{e.format}</div>
              <div className="text-green-400">{e.quality}</div>
              <div className="text-purple-400">{e.size}</div>
              <div className="text-gray-400">{e.colorspace}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔧 Advanced Techniques</h2>
            {advancedTechniques.map((t, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-purple-400">{t.technique}</span>
                <span className="text-gray-400 text-xs ml-1">- {t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⏱️ Time Savers</h2>
            {timeSavingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}