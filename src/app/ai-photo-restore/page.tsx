'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AIPhotoRestorePage() {
  const tools = [
    { tool: 'Remini', capability: 'Face enhancement', platform: 'Mobile/Web' },
    { tool: 'MyHeritage', capability: 'Photo enhancer, animate', platform: 'Web' },
    { tool: 'Topaz Photo AI', capability: 'Denoise, sharpen', platform: 'Desktop' },
    { tool: 'Adobe Firefly', capability: 'Generative fill gaps', platform: 'Desktop' },
    { tool: 'VanceAI', capability: 'Old photo restoration', platform: 'Web' }
  ];

  const techniques = [
    { tech: 'Colorization', fixes: 'B&W to color' },
    { tech: 'Face enhancement', fixes: 'Blurry features' },
    { tech: 'Scratch removal', fixes: 'Physical damage' },
    { tech: 'Upscaling', fixes: 'Low resolution' },
    { tech: 'Noise reduction', fixes: 'Film grain, artifacts' },
    { tech: 'Inpainting', fixes: 'Missing areas' }
  ];

  const tips = [
    'Scan at highest resolution',
    'Clean originals first',
    'AI enhances, doesn\'t create',
    'Multiple tools combine',
    'Preserve original feel',
    'Historical accuracy matters',
    'Client expectations',
    'Backup originals always'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔧 AI Photo Restoration</h1>
        <p className="text-gray-400 mb-8">Restore old and damaged photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🛠️ Restoration Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-amber-400">{t.tool}</div>
                <div className="text-gray-500">{t.capability} • {t.platform}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">✨ Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.tech}</span>
                <span className="text-gray-500">{t.fixes}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Restoration Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}