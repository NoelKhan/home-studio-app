'use client';

import React, { useState, useRef } from 'react';
import Navigation from '@/components/Navigation';

export default function BeforeAfterPage() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [selectedExample, setSelectedExample] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const editingExamples = [
    {
      name: 'Portrait Retouch',
      before: 'Flat lighting, dull colors',
      after: 'Enhanced contrast, skin smoothing, vibrant',
      edits: ['Exposure +0.5', 'Contrast +20', 'Vibrance +15', 'Clarity -10', 'Skin smoothing', 'Eye enhancement'],
      style: { before: 'bg-gradient-to-br from-gray-500 to-gray-600', after: 'bg-gradient-to-br from-orange-400 to-pink-500' }
    },
    {
      name: 'Landscape Enhancement',
      before: 'Hazy, low contrast',
      after: 'Clear, dramatic sky, punchy colors',
      edits: ['Dehaze +30', 'Contrast +25', 'Highlights -40', 'Shadows +30', 'Vibrance +25', 'Graduated filter on sky'],
      style: { before: 'bg-gradient-to-b from-gray-400 to-green-700', after: 'bg-gradient-to-b from-blue-500 to-green-500' }
    },
    {
      name: 'Product Photo',
      before: 'Uneven lighting, color cast',
      after: 'Clean, bright, accurate colors',
      edits: ['White balance corrected', 'Exposure +0.3', 'Whites +20', 'Clarity +15', 'Background cleanup', 'Sharpening'],
      style: { before: 'bg-gradient-to-br from-yellow-200 to-gray-300', after: 'bg-gradient-to-br from-white to-gray-100' }
    },
    {
      name: 'Low Light Recovery',
      before: 'Dark, noisy, underexposed',
      after: 'Properly exposed, noise reduced',
      edits: ['Exposure +2.0', 'Shadows +50', 'Noise reduction', 'Blacks -10', 'Local adjustments', 'Selective sharpening'],
      style: { before: 'bg-gradient-to-br from-gray-800 to-gray-900', after: 'bg-gradient-to-br from-gray-600 to-gray-700' }
    },
    {
      name: 'Black & White Conversion',
      before: 'Color original',
      after: 'Dramatic B&W with contrast',
      edits: ['Desaturate', 'Contrast +40', 'Clarity +20', 'Vignette', 'Grain added', 'Split toning'],
      style: { before: 'bg-gradient-to-br from-blue-400 to-green-500', after: 'bg-gradient-to-br from-gray-900 to-gray-600' }
    },
    {
      name: 'Color Grading',
      before: 'Natural/neutral colors',
      after: 'Cinematic teal & orange',
      edits: ['Split toning (shadows teal, highlights orange)', 'Contrast +15', 'Saturation adjusted', 'Color curves', 'Fade blacks'],
      style: { before: 'bg-gradient-to-br from-green-500 to-blue-400', after: 'bg-gradient-to-br from-teal-600 to-orange-400' }
    }
  ];

  const handleSlider = (e: React.MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percent = (x / rect.width) * 100;
      setSliderPosition(Math.max(0, Math.min(100, percent)));
    }
  };

  const editingTips = [
    {
      category: 'Basic Adjustments',
      tips: [
        'Always start with exposure and white balance',
        'Use highlights/shadows before exposure for recovery',
        'Clarity adds midtone contrast - use sparingly on portraits',
        'Vibrance is more subtle than saturation'
      ]
    },
    {
      category: 'Portraits',
      tips: [
        'Reduce clarity slightly for softer skin',
        'Use local adjustments for eye/teeth brightening',
        'Orange luminance slider for skin smoothing',
        'Don\'t over-edit - keep it natural'
      ]
    },
    {
      category: 'Landscapes',
      tips: [
        'Use graduated filters for sky enhancement',
        'Dehaze works wonders on hazy shots',
        'Boost vibrance instead of saturation',
        'Watch for halos when adding too much clarity'
      ]
    },
    {
      category: 'Color Grading',
      tips: [
        'Less is more - subtle grades look professional',
        'Use curves for precise color control',
        'Split toning adds mood to highlights/shadows',
        'Calibration panel for film-like looks'
      ]
    }
  ];

  const current = editingExamples[selectedExample];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Before & After</h1>
        <p className="text-gray-400 mb-8">See the impact of photo editing with interactive comparisons</p>

        {/* Example Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {editingExamples.map((ex, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedExample(idx)}
              className={`px-4 py-2 rounded-lg ${
                selectedExample === idx ? 'bg-yellow-600' : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {ex.name}
            </button>
          ))}
        </div>

        {/* Before/After Slider */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <div 
            ref={containerRef}
            className="relative h-80 rounded-lg overflow-hidden cursor-ew-resize"
            onClick={handleSlider}
            onMouseMove={(e) => e.buttons === 1 && handleSlider(e)}
          >
            {/* After (full width background) */}
            <div className={`absolute inset-0 ${current.style.after} flex items-center justify-center`}>
              <div className="text-center">
                <div className="text-6xl mb-2">✨</div>
                <div className="text-xl font-bold">After</div>
                <div className="text-sm opacity-75">{current.after}</div>
              </div>
            </div>
            
            {/* Before (clipped) */}
            <div 
              className={`absolute inset-0 ${current.style.before} flex items-center justify-center`}
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <div className="text-center">
                <div className="text-6xl mb-2">📷</div>
                <div className="text-xl font-bold">Before</div>
                <div className="text-sm opacity-75">{current.before}</div>
              </div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900">
                ↔️
              </div>
            </div>
          </div>
          <p className="text-center text-gray-400 text-sm mt-3">Drag slider or click to compare</p>
        </div>

        {/* Edits Applied */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">🎨 Edits Applied: {current.name}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {current.edits.map((edit, idx) => (
              <div key={idx} className="bg-gray-700 rounded px-3 py-2 flex items-center gap-2">
                <span className="text-green-400">✓</span>
                {edit}
              </div>
            ))}
          </div>
        </div>

        {/* Editing Tips */}
        <h2 className="text-2xl font-bold mb-4">📚 Editing Tips by Category</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {editingTips.map((cat, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-5">
              <h3 className="font-bold text-yellow-400 mb-3">{cat.category}</h3>
              <ul className="space-y-2">
                {cat.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-blue-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Common Editing Workflow */}
        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">🔄 Standard Editing Workflow</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: '1. Import', desc: 'Cull & rate images', icon: '📥' },
              { step: '2. Global', desc: 'Exposure, WB, contrast', icon: '🌍' },
              { step: '3. Local', desc: 'Dodge, burn, masks', icon: '🎯' },
              { step: '4. Color', desc: 'Grading, HSL, curves', icon: '🎨' },
              { step: '5. Export', desc: 'Resize, sharpen, save', icon: '📤' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-800/50 rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="font-bold">{item.step}</div>
                <div className="text-sm text-gray-400">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
