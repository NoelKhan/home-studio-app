'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RichardAvedonPage() {
  const facts = [
    { fact: 'Born', detail: '1923, New York' },
    { fact: 'Known for', detail: 'Fashion, portraits' },
    { fact: 'Publications', detail: 'Vogue, Harper\'s Bazaar' },
    { fact: 'Style', detail: 'White background, stark' }
  ];

  const works = [
    { image: 'Dovima with Elephants', year: '1955' },
    { image: 'In the American West', year: '1979-84' },
    { image: 'Nastassja Kinski & Serpent', year: '1981' },
    { image: 'The Beatles', year: '1967' }
  ];

  const lessons = [
    'White background power',
    'Capture personality',
    'Motion in fashion',
    'Stark simplicity',
    'Connect with subjects',
    'Break fashion rules',
    'Show real character',
    'Light shapes everything'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👔 Richard Avedon</h1>
        <p className="text-gray-400 mb-8">Fashion photography legend</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-300">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">{f.fact}</span>
                <span className="text-gray-400">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-zinc-300">🖼️ Iconic Images</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-zinc-300">{w.image}</span>
                <span className="text-gray-400">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-slate-800 to-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Avedon Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-slate-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}