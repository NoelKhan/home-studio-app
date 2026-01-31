'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

const HISTOGRAM_TIPS = [
  {
    pattern: 'left-heavy',
    name: 'Underexposed',
    visual: [90, 70, 40, 15, 5, 3, 2],
    issue: 'Image is too dark, detail lost in shadows',
    fix: 'Increase exposure: lower f-stop, slower shutter, or higher ISO'
  },
  {
    pattern: 'right-heavy',
    name: 'Overexposed',
    visual: [2, 3, 5, 15, 40, 70, 90],
    issue: 'Image is too bright, highlights are blown out',
    fix: 'Decrease exposure: higher f-stop, faster shutter, or lower ISO'
  },
  {
    pattern: 'balanced',
    name: 'Well Exposed',
    visual: [10, 30, 60, 90, 60, 30, 10],
    issue: 'Good tonal range across the image',
    fix: 'No adjustment needed - full range of tones captured'
  },
  {
    pattern: 'high-contrast',
    name: 'High Contrast',
    visual: [80, 20, 5, 5, 5, 20, 80],
    issue: 'Peaks at both ends, missing midtones',
    fix: 'May be intentional (silhouettes), or use fill light/reflector'
  },
  {
    pattern: 'low-contrast',
    name: 'Low Contrast (Flat)',
    visual: [5, 15, 40, 60, 40, 15, 5],
    issue: 'Narrow range, no true blacks or whites',
    fix: 'Add contrast in post, or adjust lighting for more drama'
  },
  {
    pattern: 'high-key',
    name: 'High Key (Intentional)',
    visual: [2, 5, 15, 35, 60, 80, 90],
    issue: 'Bright, airy feel - mostly highlights',
    fix: 'Often desired for portraits, beauty, product shots'
  },
  {
    pattern: 'low-key',
    name: 'Low Key (Intentional)',
    visual: [90, 80, 60, 35, 15, 5, 2],
    issue: 'Dark, moody feel - mostly shadows',
    fix: 'Often desired for dramatic portraits, film noir style'
  },
];

const CLIPPING_WARNING = {
  shadows: 'Pure black areas (0,0,0) - no detail recoverable',
  highlights: 'Pure white areas (255,255,255) - no detail recoverable',
};

export default function HistogramPage() {
  const [selectedPattern, setSelectedPattern] = useState(HISTOGRAM_TIPS[2]);
  const [showRGB, setShowRGB] = useState(false);

  const maxHeight = Math.max(...selectedPattern.visual);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">📊 Histogram Guide</h1>
        <p className="text-gray-400 mb-8">Learn to read and use histograms for proper exposure</p>

        {/* Pattern Selection */}
        <div className="flex flex-wrap gap-2 mb-6">
          {HISTOGRAM_TIPS.map((tip) => (
            <button
              key={tip.pattern}
              onClick={() => setSelectedPattern(tip)}
              className={`px-4 py-2 rounded-lg text-sm ${
                selectedPattern.pattern === tip.pattern
                  ? 'bg-blue-600'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {tip.name}
            </button>
          ))}
        </div>

        {/* Histogram Visualization */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">{selectedPattern.name}</h2>
            <button
              onClick={() => setShowRGB(!showRGB)}
              className="text-sm bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded"
            >
              {showRGB ? 'Luminance' : 'Show RGB'}
            </button>
          </div>

          {/* Histogram Display */}
          <div className="relative bg-gray-900 rounded-lg p-4 h-48">
            <div className="flex items-end justify-between h-full gap-1">
              {selectedPattern.visual.map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                  {showRGB ? (
                    <div className="w-full flex gap-0.5 items-end h-full">
                      <div 
                        className="flex-1 bg-red-500/70 rounded-t"
                        style={{ height: `${(height / maxHeight) * 100 * (0.8 + Math.random() * 0.4)}%` }}
                      />
                      <div 
                        className="flex-1 bg-green-500/70 rounded-t"
                        style={{ height: `${(height / maxHeight) * 100 * (0.8 + Math.random() * 0.4)}%` }}
                      />
                      <div 
                        className="flex-1 bg-blue-500/70 rounded-t"
                        style={{ height: `${(height / maxHeight) * 100 * (0.8 + Math.random() * 0.4)}%` }}
                      />
                    </div>
                  ) : (
                    <div 
                      className="w-full bg-white/80 rounded-t"
                      style={{ height: `${(height / maxHeight) * 100}%` }}
                    />
                  )}
                </div>
              ))}
            </div>
            
            {/* Axis labels */}
            <div className="absolute bottom-0 left-4 right-4 flex justify-between text-xs text-gray-500 -mb-5">
              <span>Shadows</span>
              <span>Midtones</span>
              <span>Highlights</span>
            </div>

            {/* Clipping indicators */}
            {selectedPattern.visual[0] > 70 && (
              <div className="absolute left-2 top-2 bg-blue-600 text-xs px-2 py-1 rounded">
                ⚠️ Shadow clipping
              </div>
            )}
            {selectedPattern.visual[selectedPattern.visual.length - 1] > 70 && (
              <div className="absolute right-2 top-2 bg-red-600 text-xs px-2 py-1 rounded">
                ⚠️ Highlight clipping
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="text-red-400 font-semibold mb-1">⚠️ Issue</h3>
              <p className="text-gray-400 text-sm">{selectedPattern.issue}</p>
            </div>
            <div>
              <h3 className="text-green-400 font-semibold mb-1">✓ Solution</h3>
              <p className="text-gray-400 text-sm">{selectedPattern.fix}</p>
            </div>
          </div>
        </div>

        {/* Canon 550D Histogram Access */}
        <div className="bg-blue-900/30 border border-blue-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-3">📷 View Histogram on Canon 550D</h2>
          <div className="grid gap-4 md:grid-cols-2 text-sm">
            <div>
              <h3 className="text-white font-medium mb-2">During Playback:</h3>
              <ol className="text-gray-400 space-y-1">
                <li>1. Take a photo</li>
                <li>2. Press <kbd className="bg-gray-700 px-2 py-0.5 rounded">▶️</kbd> (Playback)</li>
                <li>3. Press <kbd className="bg-gray-700 px-2 py-0.5 rounded">INFO</kbd> repeatedly</li>
                <li>4. Cycle to histogram view</li>
              </ol>
            </div>
            <div>
              <h3 className="text-white font-medium mb-2">In Live View:</h3>
              <ol className="text-gray-400 space-y-1">
                <li>1. Press Live View button</li>
                <li>2. Press <kbd className="bg-gray-700 px-2 py-0.5 rounded">INFO</kbd></li>
                <li>3. Histogram shows in corner</li>
                <li>4. Updates in real-time!</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Clipping Info */}
        <div className="grid gap-4 md:grid-cols-2 mb-6">
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3 text-blue-400">🔵 Shadow Clipping</h3>
            <p className="text-gray-400 text-sm mb-2">{CLIPPING_WARNING.shadows}</p>
            <p className="text-sm text-gray-500">Enable &quot;Highlight Alert&quot; in playback to see blinkies for blown areas</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3 text-red-400">🔴 Highlight Clipping</h3>
            <p className="text-gray-400 text-sm mb-2">{CLIPPING_WARNING.highlights}</p>
            <p className="text-sm text-gray-500">Expose to the Right (ETTR): keep histogram just touching right edge</p>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">💡 Histogram Tips</h2>
          <div className="grid gap-4 md:grid-cols-2 text-sm text-gray-400">
            <div>
              <h3 className="text-white font-medium mb-1">ETTR (Expose to the Right)</h3>
              <p>Push exposure as high as possible without clipping highlights. Recover in post for lowest noise.</p>
            </div>
            <div>
              <h3 className="text-white font-medium mb-1">RGB Channels</h3>
              <p>Individual color channels can clip while luminance looks fine. Check RGB mode for skin tones.</p>
            </div>
            <div>
              <h3 className="text-white font-medium mb-1">Scene Dependent</h3>
              <p>A &quot;perfect&quot; histogram depends on the scene. Snow scenes should be right-heavy, night shots left-heavy.</p>
            </div>
            <div>
              <h3 className="text-white font-medium mb-1">RAW vs JPEG</h3>
              <p>Camera histogram shows JPEG preview. RAW files have 1-2 stops more highlight recovery available.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
