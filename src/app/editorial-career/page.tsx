'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EditorialCareerPage() {
  const outlets = [
    { outlet: 'Fashion magazines', example: 'Vogue, Harper\'s' },
    { outlet: 'News publications', example: 'Time, Newsweek' },
    { outlet: 'Lifestyle', example: 'Travel + Leisure' },
    { outlet: 'Trade publications', example: 'Industry specific' },
    { outlet: 'Digital media', example: 'BuzzFeed, Vice' }
  ];

  const skills = [
    { skill: 'Storytelling', importance: 'Essential' },
    { skill: 'Quick turnaround', importance: 'Critical' },
    { skill: 'Adaptability', importance: 'High' },
    { skill: 'People skills', importance: 'High' },
    { skill: 'Research ability', importance: 'Important' }
  ];

  const tips = [
    'Build photo essay portfolio',
    'Pitch story ideas',
    'Know publication style',
    'Meet photo editors',
    'Understand usage rights',
    'Quick turnaround ability',
    'Develop point of view',
    'Tell compelling stories'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📰 Editorial Career</h1>
        <p className="text-gray-400 mb-8">Photography for publications</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📚 Outlets</h2>
            {outlets.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{o.outlet}</span>
                <span className="text-gray-500">{o.example}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🎯 Skills Needed</h2>
            {skills.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{s.skill}</span>
                <span className="text-gray-500">{s.importance}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Editorial Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}