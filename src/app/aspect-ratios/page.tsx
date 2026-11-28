'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function AspectRatiosPage() {
  const [selectedRatio, setSelectedRatio] = useState('3:2');
  const [imageWidth, setImageWidth] = useState(6000);
  const [imageHeight, setImageHeight] = useState(4000);

  const aspectRatios = [
    {
      ratio: '3:2',
      decimal: 1.5,
      name: 'Standard Camera',
      uses: ['Default DSLR/Mirrorless', 'Canon 550D Native', '4x6 prints', '6x9 prints'],
      platforms: ['Camera default'],
      common: ['4x6"', '6x9"', '8x12"', '12x18"', '16x24"', '20x30"'],
      crop550d: { width: 5184, height: 3456 }
    },
    {
      ratio: '4:3',
      decimal: 1.333,
      name: 'Four Thirds',
      uses: ['Micro Four Thirds', 'iPad display', 'Some monitors'],
      platforms: ['iPad', 'Standard monitors'],
      common: ['4x3"', '8x6"', '12x9"', '16x12"'],
      crop550d: { width: 4608, height: 3456 }
    },
    {
      ratio: '16:9',
      decimal: 1.778,
      name: 'Widescreen',
      uses: ['YouTube thumbnails', 'TV displays', 'Cinematic look'],
      platforms: ['YouTube', 'Facebook video', 'TV displays'],
      common: ['1920x1080', '3840x2160', 'HD video'],
      crop550d: { width: 5184, height: 2916 }
    },
    {
      ratio: '1:1',
      decimal: 1,
      name: 'Square',
      uses: ['Instagram posts', 'Album covers', 'Profile pictures'],
      platforms: ['Instagram', 'Facebook', 'LinkedIn'],
      common: ['1080x1080', '2048x2048', '3000x3000'],
      crop550d: { width: 3456, height: 3456 }
    },
    {
      ratio: '4:5',
      decimal: 0.8,
      name: 'Portrait',
      uses: ['Instagram portrait', '8x10 prints', 'Vertical social'],
      platforms: ['Instagram', 'Pinterest', 'Facebook'],
      common: ['1080x1350', '8x10"', '16x20"'],
      crop550d: { width: 2765, height: 3456 }
    },
    {
      ratio: '9:16',
      decimal: 0.5625,
      name: 'Stories/Reels',
      uses: ['Instagram Stories', 'TikTok', 'YouTube Shorts', 'Reels'],
      platforms: ['Instagram Stories', 'TikTok', 'Snapchat'],
      common: ['1080x1920', '1440x2560'],
      crop550d: { width: 1944, height: 3456 }
    },
    {
      ratio: '5:4',
      decimal: 1.25,
      name: 'Large Format',
      uses: ['8x10 prints (landscape)', 'Large format cameras'],
      platforms: ['Print'],
      common: ['5x4"', '10x8"', '20x16"'],
      crop550d: { width: 4320, height: 3456 }
    },
    {
      ratio: '2:3',
      decimal: 0.667,
      name: 'Portrait 3:2',
      uses: ['Vertical camera default', 'Pinterest pins'],
      platforms: ['Pinterest', 'Print'],
      common: ['1000x1500', '4x6" vertical'],
      crop550d: { width: 2304, height: 3456 }
    },
    {
      ratio: '21:9',
      decimal: 2.33,
      name: 'Ultrawide',
      uses: ['Cinematic', 'Panorama', 'Website headers'],
      platforms: ['Website banners', 'Movie format'],
      common: ['2560x1080', '3440x1440'],
      crop550d: { width: 5184, height: 2222 }
    },
    {
      ratio: '2.35:1',
      decimal: 2.35,
      name: 'Cinemascope',
      uses: ['Film industry standard', 'Cinematic photography'],
      platforms: ['Cinema', 'Netflix'],
      common: ['Movie format'],
      crop550d: { width: 5184, height: 2206 }
    }
  ];

  const currentRatio = aspectRatios.find(r => r.ratio === selectedRatio);

  const calculateCrop = (ratio: { width: number; height: number }) => {
    const megapixels = (ratio.width * ratio.height) / 1000000;
    const percentUsed = (megapixels / 17.9) * 100; // Canon 550D = 17.9 MP
    return { megapixels: megapixels.toFixed(1), percentUsed: percentUsed.toFixed(0) };
  };

  const calculateCustomCrop = () => {
    const currentDecimal = imageWidth / imageHeight;
    const matchingRatio = aspectRatios.find(r => Math.abs(r.decimal - currentDecimal) < 0.01);
    return matchingRatio?.ratio || `${(currentDecimal).toFixed(2)}:1`;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Aspect Ratio Guide</h1>
        <p className="text-gray-400 mb-8">Crop and resize for different platforms and print sizes</p>
        
        {/* Canon 550D Info */}
        <div className="bg-blue-900/30 rounded-lg p-4 mb-8">
          <h3 className="font-semibold text-blue-400 mb-2">📷 Canon 550D Native Resolution</h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Resolution:</span>
              <span className="ml-2">5184 × 3456 px</span>
            </div>
            <div>
              <span className="text-gray-400">Megapixels:</span>
              <span className="ml-2">17.9 MP</span>
            </div>
            <div>
              <span className="text-gray-400">Aspect Ratio:</span>
              <span className="ml-2">3:2</span>
            </div>
          </div>
        </div>

        {/* Visual Ratio Selector */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Select Aspect Ratio</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {aspectRatios.map(ratio => (
              <button
                key={ratio.ratio}
                onClick={() => setSelectedRatio(ratio.ratio)}
                className={`p-4 rounded-lg transition-all ${
                  selectedRatio === ratio.ratio
                    ? 'bg-yellow-600 ring-2 ring-yellow-400'
                    : 'bg-gray-800 hover:bg-gray-700'
                }`}
              >
                <div className="flex justify-center mb-2">
                  <div 
                    className="bg-gray-600 rounded"
                    style={{
                      width: ratio.decimal >= 1 ? '60px' : `${60 * ratio.decimal}px`,
                      height: ratio.decimal >= 1 ? `${60 / ratio.decimal}px` : '60px',
                    }}
                  />
                </div>
                <div className="text-lg font-bold">{ratio.ratio}</div>
                <div className="text-xs text-gray-400">{ratio.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Ratio Details */}
        {currentRatio && (
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4 text-yellow-400">{currentRatio.ratio} - {currentRatio.name}</h2>
              
              {/* Visual Preview */}
              <div className="flex justify-center mb-6 bg-gray-900 p-4 rounded-lg">
                <div className="relative">
                  {/* Original 3:2 outline */}
                  <div 
                    className="border-2 border-dashed border-gray-600 rounded"
                    style={{ width: '200px', height: '133px' }}
                  >
                    {/* Cropped area */}
                    <div 
                      className="absolute bg-yellow-500/30 rounded"
                      style={{
                        width: currentRatio.decimal >= 1.5 ? '200px' : `${133 * currentRatio.decimal}px`,
                        height: currentRatio.decimal >= 1.5 ? `${200 / currentRatio.decimal}px` : '133px',
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)'
                      }}
                    />
                  </div>
                  <div className="text-center text-xs text-gray-500 mt-2">
                    Crop preview (yellow) on 3:2 frame
                  </div>
                </div>
              </div>

              {/* Crop Stats */}
              <div className="bg-gray-700 rounded-lg p-4 mb-4">
                <h3 className="font-semibold mb-2">Canon 550D Crop:</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Resolution:</span>
                    <div className="font-mono">{currentRatio.crop550d.width} × {currentRatio.crop550d.height}</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Megapixels:</span>
                    <div>{calculateCrop(currentRatio.crop550d).megapixels} MP</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Sensor Used:</span>
                    <div>{calculateCrop(currentRatio.crop550d).percentUsed}%</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Decimal:</span>
                    <div>{currentRatio.decimal}</div>
                  </div>
                </div>
              </div>

              {/* Uses */}
              <div className="mb-4">
                <h3 className="font-semibold mb-2 text-gray-400">Common Uses:</h3>
                <div className="flex flex-wrap gap-2">
                  {currentRatio.uses.map((use, i) => (
                    <span key={i} className="bg-blue-900/50 px-3 py-1 rounded text-sm">
                      {use}
                    </span>
                  ))}
                </div>
              </div>

              {/* Platforms */}
              <div>
                <h3 className="font-semibold mb-2 text-gray-400">Platforms:</h3>
                <div className="flex flex-wrap gap-2">
                  {currentRatio.platforms.map((plat, i) => (
                    <span key={i} className="bg-purple-900/50 px-3 py-1 rounded text-sm">
                      {plat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Common Sizes */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Common Sizes ({currentRatio.ratio})</h3>
              
              <div className="space-y-3">
                {currentRatio.common.map((size, i) => (
                  <div key={i} className="bg-gray-700 rounded p-3 flex justify-between items-center">
                    <span className="font-mono">{size}</span>
                    <span className="text-yellow-400">✓</span>
                  </div>
                ))}
              </div>

              {/* Print Size Calculator */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className="font-semibold mb-3">Print Sizes at 300 DPI</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Maximum print (300dpi):</span>
                    <span>{(currentRatio.crop550d.width / 300).toFixed(1)}&quot; × {(currentRatio.crop550d.height / 300).toFixed(1)}&quot;</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Web (72dpi):</span>
                    <span>{(currentRatio.crop550d.width / 72).toFixed(0)}&quot; × {(currentRatio.crop550d.height / 72).toFixed(0)}&quot;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Custom Calculator */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">📐 Custom Dimension Calculator</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Width (px)</label>
              <input
                type="number"
                value={imageWidth}
                onChange={(e) => setImageWidth(Number(e.target.value))}
                className="w-full bg-gray-700 rounded p-2"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Height (px)</label>
              <input
                type="number"
                value={imageHeight}
                onChange={(e) => setImageHeight(Number(e.target.value))}
                className="w-full bg-gray-700 rounded p-2"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Aspect Ratio</label>
              <div className="bg-gray-700 rounded p-2 text-yellow-400 font-mono">
                {calculateCustomCrop()}
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Megapixels</label>
              <div className="bg-gray-700 rounded p-2">
                {((imageWidth * imageHeight) / 1000000).toFixed(2)} MP
              </div>
            </div>
          </div>
        </div>

        {/* Platform Quick Reference */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">📱 Platform Quick Reference</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-pink-600 to-purple-600 rounded-lg p-4">
              <h3 className="font-bold mb-2">Instagram</h3>
              <ul className="text-sm space-y-1">
                <li>• Feed Post: 1:1 (1080×1080)</li>
                <li>• Portrait: 4:5 (1080×1350)</li>
                <li>• Landscape: 1.91:1 (1080×566)</li>
                <li>• Stories/Reels: 9:16 (1080×1920)</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg p-4">
              <h3 className="font-bold mb-2">Facebook</h3>
              <ul className="text-sm space-y-1">
                <li>• Feed: 1.91:1 (1200×630)</li>
                <li>• Cover: 2.7:1 (820×312)</li>
                <li>• Profile: 1:1 (170×170)</li>
                <li>• Stories: 9:16 (1080×1920)</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-lg p-4">
              <h3 className="font-bold mb-2">YouTube</h3>
              <ul className="text-sm space-y-1">
                <li>• Thumbnail: 16:9 (1280×720)</li>
                <li>• Video: 16:9 (1920×1080)</li>
                <li>• Shorts: 9:16 (1080×1920)</li>
                <li>• Banner: 16:9 (2560×1440)</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
