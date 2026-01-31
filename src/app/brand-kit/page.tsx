'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BrandKitPage() {
  const brandElements = [
    { element: 'Logo', desc: 'Primary, secondary, icon versions' },
    { element: 'Color Palette', desc: 'Primary, secondary, accent colors' },
    { element: 'Typography', desc: 'Headings, body, accent fonts' },
    { element: 'Photography Style', desc: 'Editing style, mood, tones' },
    { element: 'Voice & Tone', desc: 'How you communicate' },
    { element: 'Patterns/Textures', desc: 'Supporting visual elements' }
  ];

  const files = [
    { file: 'Logo files', formats: 'PNG, SVG, PDF' },
    { file: 'Brand guidelines', formats: 'PDF' },
    { file: 'Social templates', formats: 'PSD, Canva' },
    { file: 'Email signature', formats: 'HTML' },
    { file: 'Watermark', formats: 'PNG transparent' }
  ];

  const tips = [
    'Keep brand consistent everywhere',
    'Create templates for efficiency',
    'Document everything in a guide',
    'Review and refresh annually',
    'Use brand colors in editing style'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Brand Kit</h1>
        <p className="text-gray-400 mb-8">Build a cohesive visual identity</p>

        <h2 className="text-2xl font-bold mb-4">🧩 Brand Elements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {brandElements.map((b, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{b.element}</h3>
              <p className="text-sm text-gray-400">{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📁 Essential Files</h2>
            {files.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.file}</span>
                <span className="text-gray-400">{f.formats}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Branding Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}