'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

interface PrintSize {
  name: string;
  width: number;
  height: number;
  dpi: number;
  use: string;
}

const STANDARD_PRINTS: PrintSize[] = [
  { name: '4×6"', width: 4, height: 6, dpi: 300, use: 'Wallet prints, small frames' },
  { name: '5×7"', width: 5, height: 7, dpi: 300, use: 'Small desk frames' },
  { name: '8×10"', width: 8, height: 10, dpi: 300, use: 'Standard portrait frames' },
  { name: '8.5×11"', width: 8.5, height: 11, dpi: 300, use: 'Letter size, documents' },
  { name: '11×14"', width: 11, height: 14, dpi: 300, use: 'Medium wall prints' },
  { name: '12×18"', width: 12, height: 18, dpi: 300, use: 'Large prints' },
  { name: '16×20"', width: 16, height: 20, dpi: 300, use: 'Gallery prints' },
  { name: '20×24"', width: 20, height: 24, dpi: 300, use: 'Large wall art' },
  { name: '24×36"', width: 24, height: 36, dpi: 240, use: 'Poster size' },
  { name: '30×40"', width: 30, height: 40, dpi: 200, use: 'Large poster' },
];

const CANON_550D = {
  width: 5184,
  height: 3456,
  megapixels: 18
};

export default function PrintCalcPage() {
  const [imageWidth, setImageWidth] = useState(CANON_550D.width);
  const [imageHeight, setImageHeight] = useState(CANON_550D.height);
  const [customWidth, setCustomWidth] = useState(8);
  const [customHeight, setCustomHeight] = useState(10);
  const [customDpi, setCustomDpi] = useState(300);

  const calculateQuality = (printWidth: number, printHeight: number, dpi: number) => {
    const neededWidth = printWidth * dpi;
    const neededHeight = printHeight * dpi;
    
    // Check both orientations
    const landscape = Math.min(imageWidth / neededWidth, imageHeight / neededHeight);
    const portrait = Math.min(imageWidth / neededHeight, imageHeight / neededWidth);
    const ratio = Math.max(landscape, portrait);
    
    if (ratio >= 1) return { quality: 'excellent', ratio, color: 'text-green-400', bg: 'bg-green-900/30' };
    if (ratio >= 0.75) return { quality: 'good', ratio, color: 'text-yellow-400', bg: 'bg-yellow-900/30' };
    if (ratio >= 0.5) return { quality: 'acceptable', ratio, color: 'text-orange-400', bg: 'bg-orange-900/30' };
    return { quality: 'poor', ratio, color: 'text-red-400', bg: 'bg-red-900/30' };
  };

  const getMaxPrintSize = (dpi: number) => {
    const maxWidth = imageWidth / dpi;
    const maxHeight = imageHeight / dpi;
    return { width: maxWidth.toFixed(1), height: maxHeight.toFixed(1) };
  };

  const maxAt300 = getMaxPrintSize(300);
  const maxAt240 = getMaxPrintSize(240);
  const maxAt200 = getMaxPrintSize(200);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">🖼️ Print Size Calculator</h1>
        <p className="text-gray-400 mb-8">Find the best print sizes for your image resolution</p>

        {/* Image Resolution Input */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Your Image Resolution</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Width (pixels)</label>
              <input
                type="number"
                value={imageWidth}
                onChange={(e) => setImageWidth(parseInt(e.target.value) || 0)}
                className="w-full bg-gray-700 rounded-lg px-4 py-2"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Height (pixels)</label>
              <input
                type="number"
                value={imageHeight}
                onChange={(e) => setImageHeight(parseInt(e.target.value) || 0)}
                className="w-full bg-gray-700 rounded-lg px-4 py-2"
              />
            </div>
          </div>
          <button
            onClick={() => { setImageWidth(CANON_550D.width); setImageHeight(CANON_550D.height); }}
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            Reset to Canon 550D ({CANON_550D.width}×{CANON_550D.height})
          </button>
          
          <div className="mt-4 pt-4 border-t border-gray-700">
            <p className="text-sm text-gray-400">
              <span className="font-medium text-white">{((imageWidth * imageHeight) / 1000000).toFixed(1)} megapixels</span>
              {' • '}
              Max print at 300 DPI: <span className="text-green-400">{maxAt300.width}×{maxAt300.height}&quot;</span>
              {' • '}
              at 240 DPI: <span className="text-yellow-400">{maxAt240.width}×{maxAt240.height}&quot;</span>
              {' • '}
              at 200 DPI: <span className="text-orange-400">{maxAt200.width}×{maxAt200.height}&quot;</span>
            </p>
          </div>
        </div>

        {/* Standard Print Sizes */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Standard Print Sizes</h2>
          <div className="space-y-2">
            {STANDARD_PRINTS.map(print => {
              const result = calculateQuality(print.width, print.height, print.dpi);
              return (
                <div key={print.name} className={`flex items-center justify-between p-3 rounded-lg ${result.bg}`}>
                  <div className="flex items-center gap-4">
                    <span className="font-mono font-medium w-20">{print.name}</span>
                    <span className="text-sm text-gray-400">{print.use}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500">{print.dpi} DPI</span>
                    <span className={`font-medium capitalize ${result.color}`}>
                      {result.quality}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Calculator */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Custom Size Calculator</h2>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Print Width (inches)</label>
              <input
                type="number"
                step="0.5"
                value={customWidth}
                onChange={(e) => setCustomWidth(parseFloat(e.target.value) || 0)}
                className="w-full bg-gray-700 rounded-lg px-4 py-2"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Print Height (inches)</label>
              <input
                type="number"
                step="0.5"
                value={customHeight}
                onChange={(e) => setCustomHeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-gray-700 rounded-lg px-4 py-2"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Target DPI</label>
              <select
                value={customDpi}
                onChange={(e) => setCustomDpi(parseInt(e.target.value))}
                className="w-full bg-gray-700 rounded-lg px-4 py-2"
              >
                <option value={300}>300 DPI (Best)</option>
                <option value={240}>240 DPI (Good)</option>
                <option value={200}>200 DPI (OK for distance)</option>
                <option value={150}>150 DPI (Web/Screen)</option>
              </select>
            </div>
          </div>
          
          {(() => {
            const result = calculateQuality(customWidth, customHeight, customDpi);
            const neededPixels = customWidth * customDpi * customHeight * customDpi / 1000000;
            return (
              <div className={`p-4 rounded-lg ${result.bg}`}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">
                      {customWidth}×{customHeight}&quot; at {customDpi} DPI
                    </p>
                    <p className="text-sm text-gray-400">
                      Requires {(customWidth * customDpi).toLocaleString()} × {(customHeight * customDpi).toLocaleString()} pixels ({neededPixels.toFixed(1)} MP)
                    </p>
                  </div>
                  <span className={`text-xl font-bold capitalize ${result.color}`}>
                    {result.quality}
                  </span>
                </div>
              </div>
            );
          })()}
        </div>

        {/* DPI Guide */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">📚 DPI Guide</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-green-400">300 DPI - Professional Quality</p>
                <p className="text-gray-400">Magazine quality, close viewing distance</p>
              </div>
              <div>
                <p className="font-medium text-yellow-400">240 DPI - High Quality</p>
                <p className="text-gray-400">Good for most prints, arm&apos;s length viewing</p>
              </div>
              <div>
                <p className="font-medium text-orange-400">200 DPI - Acceptable</p>
                <p className="text-gray-400">Large prints viewed from 2+ feet away</p>
              </div>
              <div>
                <p className="font-medium text-red-400">150 DPI or less</p>
                <p className="text-gray-400">Only for posters/banners viewed from distance</p>
              </div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <p className="font-medium mb-2">💡 Canon 550D Tip</p>
              <p className="text-sm text-gray-400">
                Your 18MP sensor produces excellent prints up to 11×17&quot; at 300 DPI. 
                For larger wall art, use 240 DPI for prints up to 14×21&quot; or upscale 
                in editing software using AI enhancement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
