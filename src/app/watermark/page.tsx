'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function WatermarkPage() {
  const [watermarkText, setWatermarkText] = useState('© Your Name');
  const [position, setPosition] = useState('bottom-right');
  const [opacity, setOpacity] = useState(50);
  const [fontSize, setFontSize] = useState(16);
  const [color, setColor] = useState('#ffffff');

  const positions = [
    { id: 'top-left', label: 'Top Left', style: 'top-4 left-4' },
    { id: 'top-center', label: 'Top Center', style: 'top-4 left-1/2 -translate-x-1/2' },
    { id: 'top-right', label: 'Top Right', style: 'top-4 right-4' },
    { id: 'center', label: 'Center', style: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' },
    { id: 'bottom-left', label: 'Bottom Left', style: 'bottom-4 left-4' },
    { id: 'bottom-center', label: 'Bottom Center', style: 'bottom-4 left-1/2 -translate-x-1/2' },
    { id: 'bottom-right', label: 'Bottom Right', style: 'bottom-4 right-4' },
  ];

  const watermarkStyles = [
    { name: 'Minimal Text', example: '© Name', tip: 'Clean, professional look' },
    { name: 'Name + Year', example: '© John Doe 2024', tip: 'Shows currency of work' },
    { name: 'Website', example: 'www.yoursite.com', tip: 'Promotes your brand' },
    { name: 'Logo', example: '[Logo Image]', tip: 'Most professional option' },
    { name: 'Signature Style', example: 'Handwritten font', tip: 'Personal touch' },
  ];

  const softwareGuides = [
    {
      name: 'Lightroom Classic',
      steps: [
        'Go to Export dialog',
        'Scroll to Watermarking section',
        'Check "Watermark" and click "Edit..."',
        'Choose Text or Graphic watermark',
        'Customize position, size, opacity',
        'Save as preset for future use'
      ]
    },
    {
      name: 'Photoshop',
      steps: [
        'Create text or place logo',
        'Reduce layer opacity (10-30%)',
        'Position in corner',
        'Create Action for batch processing',
        'Use File > Automate > Batch'
      ]
    },
    {
      name: 'Free Tools',
      steps: [
        'GIMP - Similar to Photoshop workflow',
        'IrfanView - Batch watermarking',
        'XnConvert - Free batch processor',
        'Watermarkly.com - Online tool',
        'FastStone Photo Resizer - Windows'
      ]
    }
  ];

  const bestPractices = [
    { do: 'Use subtle, semi-transparent marks', dont: 'Make watermark larger than subject' },
    { do: 'Position to prevent easy cropping', dont: 'Place in corners only (easy to crop)' },
    { do: 'Match style to your brand', dont: 'Use generic stock watermarks' },
    { do: 'Consider diagonal placement', dont: 'Obscure important image details' },
    { do: 'Use consistent placement', dont: 'Change position on every image' },
    { do: 'Create dark AND light versions', dont: 'Use only one color watermark' },
  ];

  const currentPosition = positions.find(p => p.id === position);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Watermark Guide</h1>
        <p className="text-gray-400 mb-8">Protect your images while maintaining quality</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Preview */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Preview</h2>
            <div className="relative aspect-video bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg overflow-hidden">
              {/* Fake image background */}
              <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30">
                📷
              </div>
              {/* Watermark */}
              <div 
                className={`absolute ${currentPosition?.style}`}
                style={{ 
                  opacity: opacity / 100,
                  fontSize: `${fontSize}px`,
                  color: color
                }}
              >
                {watermarkText}
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Settings</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Watermark Text</label>
                <input
                  type="text"
                  value={watermarkText}
                  onChange={(e) => setWatermarkText(e.target.value)}
                  className="w-full bg-gray-700 rounded p-2"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Position</label>
                <div className="grid grid-cols-3 gap-2">
                  {positions.map(pos => (
                    <button
                      key={pos.id}
                      onClick={() => setPosition(pos.id)}
                      className={`p-2 rounded text-sm ${
                        position === pos.id ? 'bg-yellow-600' : 'bg-gray-700'
                      }`}
                    >
                      {pos.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Opacity: {opacity}%</label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={opacity}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Font Size: {fontSize}px</label>
                <input
                  type="range"
                  min="10"
                  max="48"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-12 h-10 rounded cursor-pointer"
                  />
                  <button onClick={() => setColor('#ffffff')} className="bg-gray-700 px-3 rounded">White</button>
                  <button onClick={() => setColor('#000000')} className="bg-gray-700 px-3 rounded">Black</button>
                  <button onClick={() => setColor('#888888')} className="bg-gray-700 px-3 rounded">Gray</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Watermark Styles */}
        <div className="mt-8 bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Watermark Style Options</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {watermarkStyles.map((style, idx) => (
              <div key={idx} className="bg-gray-700 rounded-lg p-4 text-center">
                <div className="font-bold mb-2">{style.name}</div>
                <div className="text-gray-300 italic mb-2">{style.example}</div>
                <div className="text-xs text-gray-400">{style.tip}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Software Guides */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {softwareGuides.map((guide, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-5">
              <h3 className="font-bold text-yellow-400 mb-3">{guide.name}</h3>
              <ol className="space-y-2 text-sm">
                {guide.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-gray-500">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        {/* Best Practices */}
        <div className="mt-8 bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Best Practices</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {bestPractices.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-1 bg-green-900/30 rounded p-3">
                  <div className="text-xs text-green-400 mb-1">✓ DO</div>
                  <div className="text-sm">{item.do}</div>
                </div>
                <div className="flex-1 bg-red-900/30 rounded p-3">
                  <div className="text-xs text-red-400 mb-1">✗ DON&apos;T</div>
                  <div className="text-sm">{item.dont}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pro Tips */}
        <div className="mt-8 bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p>• <strong>For web:</strong> Low-res watermarked images protect high-res originals</p>
              <p>• <strong>For proofs:</strong> Use prominent watermarks, remove after purchase</p>
              <p>• <strong>For portfolio:</strong> Subtle or no watermark looks more professional</p>
            </div>
            <div className="space-y-2">
              <p>• <strong>Legal note:</strong> Watermarks don&apos;t replace copyright registration</p>
              <p>• <strong>Metadata:</strong> Add copyright info to EXIF data as well</p>
              <p>• <strong>Backup:</strong> Always keep unwatermarked originals safely stored</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
