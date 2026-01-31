'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeFieldcraftPage() {
  const skills = [
    { skill: 'Stealth movement', benefit: 'Get close unnoticed' },
    { skill: 'Camouflage', benefit: 'Blend with environment' },
    { skill: 'Wind awareness', benefit: 'Scent control' },
    { skill: 'Patience', benefit: 'Wait for moments' },
    { skill: 'Observation', benefit: 'Predict behavior' }
  ];

  const techniques = [
    { tech: 'Hide/blind use', when: 'Sensitive species' },
    { tech: 'Stalking', when: 'Mobile subjects' },
    { tech: 'Sit and wait', when: 'Known locations' },
    { tech: 'Vehicle as hide', when: 'Safari, roadside' },
    { tech: 'Float approach', when: 'Water-based' }
  ];

  const tips = [
    'Move slowly, pause often',
    'Avoid silhouettes',
    'Stay downwind',
    'Early arrival',
    'Know escape routes',
    'Dress appropriately',
    'Minimize gear noise',
    'Read animal signals'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎯 Wildlife Fieldcraft</h1>
        <p className="text-gray-400 mb-8">Approach techniques</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🎯 Skills</h2>
            {skills.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{s.skill}</span>
                <span className="text-gray-500">{s.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.tech}</span>
                <span className="text-gray-500">{t.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fieldcraft Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}