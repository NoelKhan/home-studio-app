'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoAssignmentsPage() {
  const assignments = [
    { name: 'Color story', prompt: 'Photograph one color all day' },
    { name: 'Letter hunt', prompt: 'Find alphabet in environment' },
    { name: '10-10-10', prompt: '10 photos, 10 steps, 10 min' },
    { name: 'Strangers', prompt: 'Photograph 5 strangers (with permission)' },
    { name: 'One lens', prompt: 'Shoot entire day with one focal length' },
    { name: 'Shadows', prompt: 'Only photograph shadows' },
    { name: 'Reflections', prompt: 'Find reflective surfaces' },
    { name: 'Emotion', prompt: 'Capture a specific emotion' }
  ];

  const benefits = [
    { benefit: 'Breaks creative blocks', how: 'Constraints inspire' },
    { benefit: 'Builds skills', how: 'Focused practice' },
    { benefit: 'New perspectives', how: 'See differently' },
    { benefit: 'Portfolio variety', how: 'Different subjects' },
    { benefit: 'Consistent practice', how: 'Regular shooting' }
  ];

  const tips = [
    'Set a deadline',
    'Share for accountability',
    'Start simple',
    'Embrace constraints',
    'Don\'t overthink',
    'Review and reflect',
    'Join challenges online',
    'Create your own prompts'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Photo Assignments</h1>
        <p className="text-gray-400 mb-8">Creative challenges to grow</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🎯 Assignment Ideas</h2>
            {assignments.map((a, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-orange-400">{a.name}</div>
                <div className="text-gray-500">{a.prompt}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{b.benefit}</span>
                <span className="text-gray-500">{b.how}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Assignment Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}