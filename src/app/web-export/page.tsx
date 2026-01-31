'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WebExportPage() {
  const formats = [
    { format: 'JPEG', use: 'Photos, complex images', quality: '80-90%' },
    { format: 'PNG', use: 'Transparency, graphics', quality: 'Lossless' },
    { format: 'WebP', use: 'Modern browsers, small size', quality: '80-85%' },
    { format: 'AVIF', use: 'Best compression, new', quality: '70-80%' }
  ];

  const sizeGuide = [
    { use: 'Thumbnail', width: '150-300px' },
    { use: 'Card/Grid', width: '400-600px' },
    { use: 'Content', width: '800-1200px' },
    { use: 'Hero/Banner', width: '1920-2560px' },
    { use: 'Retina 2x', width: 'Double target size' }
  ];

  const optimization = [
    'Resize to actual display size',
    'Use appropriate compression',
    'Strip metadata for smaller files',
    'Generate multiple sizes (srcset)',
    'Consider lazy loading',
    'Use CDN for delivery',
    'Enable browser caching',
    'Test on slow connections'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌐 Web Export</h1>
        <p className="text-gray-400 mb-8">Optimize images for web performance</p>

        <h2 className="text-2xl font-bold mb-4">📁 Format Guide</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {formats.map((f, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{f.format}</h3>
              <p className="text-sm text-gray-400">{f.use}</p>
              <p className="text-xs text-cyan-400">Quality: {f.quality}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📐 Size Guide</h2>
            {sizeGuide.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.use}</span>
                <span className="text-gray-400">{s.width}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Optimization Tips</h2>
            {optimization.map((o, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{o}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}