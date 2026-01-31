'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShadowsPage() {
  const shadowTypes = [
    { type: 'Hard Shadows', desc: 'Sharp, defined edges', created: 'Small light source, direct sun, bare flash', mood: 'Dramatic, bold, graphic' },
    { type: 'Soft Shadows', desc: 'Gradual falloff, diffused edges', created: 'Large light source, overcast, softbox', mood: 'Gentle, flattering, natural' },
    { type: 'Cast Shadows', desc: 'Shadow projected onto surface', created: 'Object blocking light source', mood: 'Depth, dimension, story' },
    { type: 'Drop Shadows', desc: 'Shadow beneath object', created: 'Light from above', mood: 'Grounding, realistic' }
  ];

  const creativeTechniques = [
    { technique: 'Shadow as Subject', desc: 'Make the shadow the main focus, not object', example: 'Person\'s shadow stretched across ground' },
    { technique: 'Window Patterns', desc: 'Blinds, frames create striped shadows', example: 'Portrait with shadow stripes across face' },
    { technique: 'Object Silhouettes', desc: 'Use objects to cast interesting shadows', example: 'Plants, lace, grid patterns on skin' },
    { technique: 'Time Progression', desc: 'Track shadow movement through day', example: 'Same scene at different times' },
    { technique: 'Double Exposure Feel', desc: 'Shadow overlapping subject', example: 'Self-portrait with own shadow' },
    { technique: 'Abstract Patterns', desc: 'Focus only on shadow shapes', example: 'Architectural shadows, nature patterns' }
  ];

  const lightSources = [
    { source: 'Direct Sunlight', shadow: 'Hard, defined', time: 'Midday harshest, morning/evening longest' },
    { source: 'Window Light', shadow: 'Varies with weather', time: 'Best patterns early/late day' },
    { source: 'Bare Bulb/Flash', shadow: 'Hard, controllable', time: 'Anytime, studio' },
    { source: 'Softbox/Diffuser', shadow: 'Soft, minimal', time: 'Reduces shadows intentionally' },
    { source: 'Multiple Lights', shadow: 'Multiple shadows possible', time: 'Creative control' }
  ];

  const practicalTips = [
    'Best shadow photos: 2 hours after sunrise or before sunset',
    'Harsh midday sun = strongest shadow patterns',
    'Use spot metering on lit areas for dramatic effect',
    'Underexpose slightly to deepen shadows',
    'Black & white often enhances shadow photography',
    'Look down - ground shadows often most interesting',
    'Windows with blinds = instant pattern light'
  ];

  const subjectIdeas = [
    'Architecture - buildings casting geometric shadows',
    'Street scenes - people\'s shadows on sidewalks',
    'Plants - leaves creating organic patterns',
    'Portraits - shadow play across face/body',
    'Still life - objects with deliberate shadow design',
    'Abstract - just the shadow, no object visible'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌑 Shadow Photography</h1>
        <p className="text-gray-400 mb-8">Use darkness creatively in your images</p>

        {/* Shadow Types */}
        <h2 className="text-2xl font-bold mb-4">🔲 Types of Shadows</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {shadowTypes.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-2">{item.type}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-gray-500 mb-1">Created by: {item.created}</p>
              <p className="text-xs text-blue-400">Mood: {item.mood}</p>
            </div>
          ))}
        </div>

        {/* Creative Techniques */}
        <h2 className="text-2xl font-bold mb-4">🎨 Creative Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {creativeTechniques.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400 mb-1">{item.technique}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-green-400">Ex: {item.example}</p>
            </div>
          ))}
        </div>

        {/* Light Sources */}
        <h2 className="text-2xl font-bold mb-4">💡 Light Sources & Their Shadows</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {lightSources.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-36">{row.source}</div>
              <div className="text-green-400 w-36">{row.shadow}</div>
              <div className="text-gray-400 text-sm flex-1">{row.time}</div>
            </div>
          ))}
        </div>

        {/* Subject Ideas */}
        <h2 className="text-2xl font-bold mb-4">📸 Subject Ideas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {subjectIdeas.map((idea, i) => (
            <div key={i} className="bg-gray-800 rounded-lg p-3 text-sm">{idea}</div>
          ))}
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-r from-gray-800 to-purple-900/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {practicalTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-purple-400">✦</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}