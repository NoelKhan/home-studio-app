'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoEducationPage() {
  const paths = [
    { path: 'Self-taught', pros: 'Free, flexible' },
    { path: 'Online courses', pros: 'Affordable, flexible' },
    { path: 'Workshops', pros: 'Hands-on learning' },
    { path: 'Degree program', pros: 'Comprehensive' }
  ];

  const skills = [
    { skill: 'Technical camera', priority: 'Essential' },
    { skill: 'Composition', priority: 'Essential' },
    { skill: 'Lighting', priority: 'Essential' },
    { skill: 'Post-processing', priority: 'High' }
  ];

  const tips = [
    'Practice daily',
    'Learn fundamentals first',
    'Study masters\' work',
    'Get feedback',
    'Join communities',
    'Never stop learning',
    'Specialize eventually',
    'Balance theory & practice'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📚 Photo Education</h1>
        <p className="text-gray-400 mb-8">Learning pathways</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🛤️ Learning Paths</h2>
            {paths.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.path}</span>
                <span className="text-gray-400">{p.pros}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🎯 Core Skills</h2>
            {skills.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.skill}</span>
                <span className="text-gray-400">{s.priority}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Education Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}