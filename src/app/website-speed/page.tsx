'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WebsiteSpeedPage() {
  const factors = [
    { factor: 'Image Size', impact: 'Major', fix: 'Compress & resize' },
    { factor: 'Hosting', impact: 'Major', fix: 'Quality host' },
    { factor: 'Code', impact: 'Medium', fix: 'Optimize' },
    { factor: 'Plugins', impact: 'Medium', fix: 'Minimize' },
    { factor: 'CDN', impact: 'High', fix: 'Enable CDN' }
  ];

  const tools = [
    { tool: 'Google PageSpeed', use: 'Score + suggestions' },
    { tool: 'GTmetrix', use: 'Detailed analysis' },
    { tool: 'WebPageTest', use: 'Real browser testing' },
    { tool: 'Lighthouse', use: 'Chrome built-in' }
  ];

  const tips = [
    'Compress all images',
    'Use WebP format',
    'Enable lazy loading',
    'Minimize plugins',
    'Use a CDN',
    'Enable caching',
    'Optimize code',
    'Test regularly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ Website Speed</h1>
        <p className="text-gray-400 mb-8">Optimize load times</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📊 Speed Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="mb-2">
                <span className="text-yellow-400">{f.factor}</span>
                <p className="text-xs text-gray-400">Impact: {f.impact} | {f.fix}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔧 Testing Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tool}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Speed Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}