'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BACKGROUND_OPTIONS, DIY_BACKDROPS, SPACE_OPTIMIZATION } from '@/data/backgrounds';

export default function BackgroundsPage() {
  const [selectedType, setSelectedType] = useState<'physical' | 'natural' | 'virtual' | null>(null);

  const filteredBackgrounds = selectedType
    ? BACKGROUND_OPTIONS.filter(bg => bg.type === selectedType)
    : BACKGROUND_OPTIONS;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">🎨 Backgrounds & Backdrops</h1>
          <p className="text-gray-300">Professional and DIY backdrop options for apartment photography</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Type Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">Filter by Type</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedType(null)}
              className={`px-4 py-2 rounded font-semibold transition ${
                selectedType === null
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              All Backgrounds ({BACKGROUND_OPTIONS.length})
            </button>
            {['physical', 'natural', 'virtual'].map(type => {
              const count = BACKGROUND_OPTIONS.filter(b => b.type === type).length;
              return (
                <button
                  key={type}
                  onClick={() => setSelectedType(type as any)}
                  className={`px-4 py-2 rounded font-semibold transition capitalize ${
                    selectedType === type
                      ? 'bg-green-600 text-white'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  {type} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Backgrounds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {filteredBackgrounds.map((bg, idx) => (
            <div key={idx} className="bg-slate-700 rounded-lg p-6 border border-slate-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{bg.name}</h3>
                  <p className="text-gray-400 text-sm mt-1 capitalize">Type: {bg.type}</p>
                </div>
                {bg.diy && (
                  <span className="bg-purple-600 text-white px-3 py-1 rounded text-sm font-semibold">
                    DIY
                  </span>
                )}
              </div>

              <p className="text-gray-300 mb-4">{bg.description}</p>

              <div className="space-y-2 text-sm mb-4">
                <div>
                  <p className="text-gray-400 font-semibold">Cost:</p>
                  <p className="text-blue-300">{bg.cost}</p>
                </div>
                {bg.dimensions && (
                  <div>
                    <p className="text-gray-400 font-semibold">Dimensions:</p>
                    <p className="text-white">{bg.dimensions}</p>
                  </div>
                )}
                <div>
                  <p className="text-gray-400 font-semibold">Space Required:</p>
                  <p className="text-white capitalize">{bg.spaceRequired}</p>
                </div>
              </div>

              {bg.materials && bg.materials.length > 0 && (
                <div className="bg-slate-800 p-3 rounded">
                  <p className="text-gray-400 font-semibold text-sm mb-2">Materials Needed:</p>
                  <ul className="space-y-1">
                    {bg.materials.map((material, i) => (
                      <li key={i} className="text-gray-300 text-sm">✓ {material}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* DIY Backdrop Guides */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">DIY Backdrop Tutorials</h2>
          <div className="space-y-6">
            {Object.entries(DIY_BACKDROPS).map(([key, backdrop]: any) => (
              <div key={key} className="bg-slate-700 rounded-lg p-8 border border-slate-600">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{backdrop.name}</h3>
                    <p className="text-blue-300 font-semibold mt-2">{backdrop.cost}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-sm">Time to Make</p>
                    <p className="text-white font-semibold">{backdrop.timeToMake}</p>
                  </div>
                </div>

                <p className="text-gray-300 mb-6">
                  <strong>Durability:</strong> {backdrop.durability}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Materials</h4>
                    <ul className="space-y-2">
                      {backdrop.materials.map((material: string, i: number) => (
                        <li key={i} className="text-gray-300">✓ {material}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Instructions</h4>
                    <ol className="space-y-2">
                      {backdrop.instructions.map((instruction: string, i: number) => (
                        <li key={i} className="text-gray-300">
                          <span className="text-blue-400 font-bold">{i + 1}.</span> {instruction}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800 p-4 rounded">
                    <p className="text-green-400 font-semibold mb-2">Pros</p>
                    <ul className="space-y-1">
                      {backdrop.pros.map((pro: string, i: number) => (
                        <li key={i} className="text-gray-300 text-sm">✓ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-800 p-4 rounded">
                    <p className="text-orange-400 font-semibold mb-2">Cons</p>
                    <ul className="space-y-1">
                      {backdrop.cons.map((con: string, i: number) => (
                        <li key={i} className="text-gray-300 text-sm">• {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Space Optimization */}
        <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
          <h2 className="text-2xl font-bold text-white mb-6">Space Optimization Tips</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(SPACE_OPTIMIZATION).map(([category, tips]: any) => (
              <div key={category}>
                <h3 className="text-lg font-semibold text-white mb-4 capitalize">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <ul className="space-y-2">
                  {tips.map((tip: string, i: number) => (
                    <li key={i} className="text-gray-300 flex gap-2">
                      <span className="text-green-400">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
