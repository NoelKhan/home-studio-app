'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SocialMediaBrandingPage() {
  const elements = [
    { element: 'Visual style', defines: 'Colors, editing style' },
    { element: 'Voice/tone', defines: 'How you communicate' },
    { element: 'Subject matter', defines: 'What you share' },
    { element: 'Values', defines: 'What you stand for' },
    { element: 'Consistency', defines: 'Recognizable identity' }
  ];

  const platforms = [
    { platform: 'Instagram', focus: 'Visual portfolio' },
    { platform: 'TikTok', focus: 'Personality/BTS' },
    { platform: 'YouTube', focus: 'Education/value' },
    { platform: 'Pinterest', focus: 'Inspiration/SEO' },
    { platform: 'LinkedIn', focus: 'Professional network' }
  ];

  const tips = [
    'Be authentically you',
    'Consistent visual style',
    'Recognizable editing',
    'Clear niche focus',
    'Show your face',
    'Share your story',
    'Engage genuinely',
    'Cross-platform consistency'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Social Media Branding</h1>
        <p className="text-gray-400 mb-8">Building your online identity</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">✨ Brand Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{e.element}</span>
                <span className="text-gray-500">{e.defines}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📱 Platform Focus</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{p.platform}</span>
                <span className="text-gray-500">{p.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Branding Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}