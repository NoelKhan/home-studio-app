'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MinimalistPage() {
  const principles = [
    { principle: 'Simplify', desc: 'Remove everything that doesn\'t add to the image', icon: '✂️' },
    { principle: 'Negative Space', desc: 'Empty space is a design element, use it boldly', icon: '⬜' },
    { principle: 'Single Subject', desc: 'One clear focal point, no competition', icon: '🎯' },
    { principle: 'Clean Lines', desc: 'Geometric shapes, leading lines, architecture', icon: '📐' },
    { principle: 'Limited Color', desc: 'Monochrome or 2-3 color palette maximum', icon: '🎨' },
    { principle: 'Intentionality', desc: 'Every element must have purpose', icon: '💭' }
  ];

  const subjectIdeas = [
    { subject: 'Architecture', examples: 'Single building, geometric facade, lone window' },
    { subject: 'Nature', examples: 'Single tree, lone flower, minimal landscape' },
    { subject: 'People', examples: 'Silhouette, figure in vast space, single detail' },
    { subject: 'Objects', examples: 'Single item on plain background, simple still life' },
    { subject: 'Abstract', examples: 'Lines, shapes, shadows, color blocks' },
    { subject: 'Urban', examples: 'Empty street, single sign, isolated bench' }
  ];

  const compositions = [
    { name: 'Central Subject', desc: 'Subject dead center, surrounded by space', when: 'Strong, bold statement' },
    { name: 'Rule of Thirds (Sparse)', desc: 'Tiny subject at intersection, rest empty', when: 'Isolation, loneliness, scale' },
    { name: 'Leading Line', desc: 'Single line drawing eye to minimal subject', when: 'Direction, journey' },
    { name: 'Frame in Frame', desc: 'Simple frame element around subject', when: 'Focus, depth' },
    { name: 'Symmetry', desc: 'Perfect mirror with single center element', when: 'Balance, calm' }
  ];

  const colorApproaches = [
    { approach: 'Monochrome', desc: 'Single color in various tones', example: 'Blue wall with blue door' },
    { approach: 'Black & White', desc: 'Ultimate simplification', example: 'High contrast silhouettes' },
    { approach: 'Complementary Pair', desc: 'Two opposite colors only', example: 'Blue sky, orange subject' },
    { approach: 'Color Pop', desc: 'Neutral + one bright color', example: 'Gray scene, red umbrella' },
    { approach: 'Muted Tones', desc: 'Desaturated, soft palette', example: 'Pastel buildings' }
  ];

  const technicalTips = [
    'Use long focal length to compress and simplify',
    'Wide aperture to blur distracting backgrounds',
    'Expose for subject, let backgrounds blow or clip',
    'Shoot in overcast for even, clean light',
    'Level horizon and verticals precisely',
    'Crop boldly in post to simplify further'
  ];

  const mistakes = [
    { mistake: 'Too many elements', fix: 'Keep removing until it feels empty, then stop' },
    { mistake: 'Cluttered background', fix: 'Change angle, move closer, blur more' },
    { mistake: 'Busy textures/patterns', fix: 'Seek smooth surfaces, solid colors' },
    { mistake: 'Weak subject', fix: 'Minimal needs strong subject to hold interest' },
    { mistake: 'Crooked lines', fix: 'Architecture must be perfectly straight' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⬜ Minimalist Photography</h1>
        <p className="text-gray-400 mb-8">Less is more - the power of simplicity</p>

        {/* Principles */}
        <h2 className="text-2xl font-bold mb-4">🎯 Core Principles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {principles.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{item.icon}</div>
              <h3 className="font-semibold text-blue-400">{item.principle}</h3>
              <p className="text-sm text-gray-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Subject Ideas */}
        <h2 className="text-2xl font-bold mb-4">📸 Subject Ideas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {subjectIdeas.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-1">{item.subject}</h3>
              <p className="text-sm text-gray-400">{item.examples}</p>
            </div>
          ))}
        </div>

        {/* Compositions */}
        <h2 className="text-2xl font-bold mb-4">📐 Compositions</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {compositions.map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold text-yellow-400 w-40">{item.name}</div>
              <div className="flex-1 text-gray-400 text-sm">{item.desc}</div>
              <div className="text-blue-400 text-sm w-40">Best: {item.when}</div>
            </div>
          ))}
        </div>

        {/* Color Approaches */}
        <h2 className="text-2xl font-bold mb-4">🎨 Color Approaches</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {colorApproaches.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400 mb-1">{item.approach}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-blue-400">Ex: {item.example}</p>
            </div>
          ))}
        </div>

        {/* Technical Tips */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Technical Tips</h2>
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="grid sm:grid-cols-2 gap-3">
            {technicalTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-blue-400">•</span>
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Mistakes */}
        <div className="bg-gradient-to-r from-red-900/30 to-gray-900/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Common Mistakes</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {mistakes.map((item, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <p className="text-red-400 text-sm mb-1">❌ {item.mistake}</p>
                <p className="text-green-400 text-sm">✓ {item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}