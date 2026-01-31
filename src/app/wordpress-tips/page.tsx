'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WordPressTipsPage() {
  const pros = [
    'Full customization',
    'Thousands of plugins',
    'Own your content',
    'SEO-friendly',
    'Large community',
    'Scalable'
  ];

  const cons = [
    'Requires maintenance',
    'Security updates needed',
    'Learning curve',
    'Hosting separate'
  ];

  const themes = [
    { name: 'Divi', best: 'Page builder' },
    { name: 'Astra', best: 'Fast + flexible' },
    { name: 'Flothemes', best: 'Photographers' },
    { name: 'Flavor', best: 'Photography' }
  ];

  const plugins = [
    { name: 'Yoast SEO', purpose: 'SEO optimization' },
    { name: 'Smush', purpose: 'Image compression' },
    { name: 'WPForms', purpose: 'Contact forms' },
    { name: 'UpdraftPlus', purpose: 'Backups' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 WordPress Tips</h1>
        <p className="text-gray-400 mb-8">CMS for photographers</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Pros</h2>
            {pros.map((p, i) => <div key={i} className="text-sm mb-1"><span className="text-green-400">•</span> {p}</div>)}
            <h2 className="text-xl font-bold mb-4 mt-4 text-red-400">❌ Cons</h2>
            {cons.map((c, i) => <div key={i} className="text-sm mb-1"><span className="text-red-400">•</span> {c}</div>)}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📐 Themes</h2>
            {themes.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.name}</span>
                <span className="text-gray-400">{t.best}</span>
              </div>
            ))}
            <h2 className="text-xl font-bold mb-4 mt-4 text-purple-400">🔌 Plugins</h2>
            {plugins.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.name}</span>
                <span className="text-gray-400">{p.purpose}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}