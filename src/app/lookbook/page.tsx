'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LookbookPage() {
  const spreads = [
    { type: 'Cover', content: 'Hero shot, brand, season' },
    { type: 'Opener', content: 'Mood setting, story intro' },
    { type: 'Product Features', content: 'Individual pieces highlighted' },
    { type: 'Lifestyle', content: 'Products in context' },
    { type: 'Details', content: 'Close-ups, textures, materials' },
    { type: 'Group/Range', content: 'Full collection view' }
  ];

  const moodElements = [
    { element: 'Location', impact: 'Sets context and vibe' },
    { element: 'Lighting', impact: 'Golden hour, dramatic, soft' },
    { element: 'Styling', impact: 'Props, accessories, layers' },
    { element: 'Model Direction', impact: 'Poses, movement, expression' },
    { element: 'Color Grading', impact: 'Overall tone and feel' }
  ];

  const tips = [
    'Tell a cohesive story',
    'Balance product and lifestyle',
    'Consistent color grading throughout',
    'Include product details/names',
    'Design for both print and digital',
    'Leave space for text overlays',
    'Consider spread layouts',
    'Create shareable social crops'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📚 Lookbook Photography</h1>
        <p className="text-gray-400 mb-8">Editorial fashion and brand storytelling</p>

        <h2 className="text-2xl font-bold mb-4">📖 Spread Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {spreads.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-pink-400">{s.type}</h3>
              <p className="text-sm text-gray-400">{s.content}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎨 Mood Elements</h2>
            {moodElements.map((m, i) => (
              <div key={i} className="mb-2">
                <span className="text-pink-400 font-semibold">{m.element}</span>
                <p className="text-xs text-gray-400">{m.impact}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Lookbook Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}