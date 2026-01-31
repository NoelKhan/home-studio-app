'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PortfolioBuildingPage() {
  const portfolioTypes = [
    { type: 'Website Portfolio', platform: 'Squarespace, Format, Wix', pro: 'Professional, custom', con: 'Monthly cost' },
    { type: 'PDF Portfolio', platform: 'InDesign, Canva', pro: 'Easy to email', con: 'Static, large files' },
    { type: 'Social Media', platform: 'Instagram, Behance', pro: 'Wide reach, free', con: 'Limited control' },
    { type: 'Physical Book', platform: 'Blurb, Artifact Uprising', pro: 'Tangible, impressive', con: 'Cost per book' }
  ];

  const curationTips = [
    { tip: 'Quality over quantity', detail: '15-30 images is ideal' },
    { tip: 'Lead with strongest', detail: 'First impression matters' },
    { tip: 'End strong too', detail: 'Last image is remembered' },
    { tip: 'Consistent style', detail: 'Show your signature look' },
    { tip: 'Tell a story', detail: 'Create visual flow' },
    { tip: 'Remove weak links', detail: 'Only as strong as weakest' }
  ];

  const portfolioSections = [
    { section: 'Hero/Featured', images: '1-3', purpose: 'Immediate impact' },
    { section: 'Specialty Work', images: '5-10', purpose: 'Your main genre' },
    { section: 'Variety', images: '5-8', purpose: 'Show range' },
    { section: 'Behind the Scenes', images: '2-3', purpose: 'Personal touch' },
    { section: 'About/Bio', images: '1-2', purpose: 'Connect personally' }
  ];

  const platformComparison = [
    { platform: 'Squarespace', cost: '$16-27/mo', ease: 'Easy', seo: 'Good', best: 'All-around' },
    { platform: 'Format', cost: '$12-25/mo', ease: 'Easy', seo: 'Good', best: 'Photographers' },
    { platform: 'Adobe Portfolio', cost: 'Free w/CC', ease: 'Medium', seo: 'Basic', best: 'CC subscribers' },
    { platform: 'WordPress', cost: 'Varies', ease: 'Medium', seo: 'Excellent', best: 'SEO focus' },
    { platform: 'SmugMug', cost: '$13-48/mo', ease: 'Easy', seo: 'Good', best: 'Print sales' }
  ];

  const updatingTips = [
    'Review quarterly minimum',
    'Replace older work with newer',
    'Keep consistent style',
    'Test load times',
    'Get feedback from peers',
    'Track which images get attention',
    'Update bio/about annually',
    'Check for broken links'
  ];

  const commonMistakes = [
    { mistake: 'Too many images', fix: 'Curate ruthlessly - 20-30 max' },
    { mistake: 'Inconsistent editing', fix: 'Develop signature style' },
    { mistake: 'Poor image order', fix: 'Start and end strong' },
    { mistake: 'Slow loading', fix: 'Optimize images for web' },
    { mistake: 'No contact info', fix: 'Make it easy to hire you' },
    { mistake: 'Outdated work', fix: 'Review and update regularly' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📁 Portfolio Building</h1>
        <p className="text-gray-400 mb-8">Curate and present your best work effectively</p>

        <h2 className="text-2xl font-bold mb-4">📋 Portfolio Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {portfolioTypes.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{p.type}</h3>
              <p className="text-sm text-gray-400">{p.platform}</p>
              <p className="text-xs text-green-400">+ {p.pro}</p>
              <p className="text-xs text-red-400">- {p.con}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📸 Portfolio Sections</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {portfolioSections.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.section}</h3>
              <p className="text-sm text-yellow-400">{s.images} images</p>
              <p className="text-xs text-gray-400">{s.purpose}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🌐 Platform Comparison</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-5 gap-2 p-4 bg-gray-700 font-semibold text-sm">
            <div>Platform</div><div>Cost</div><div>Ease</div><div>SEO</div><div>Best For</div>
          </div>
          {platformComparison.map((p, i) => (
            <div key={i} className="grid grid-cols-5 gap-2 p-4 border-t border-gray-700 text-sm">
              <div className="text-blue-400">{p.platform}</div>
              <div className="text-green-400 text-xs">{p.cost}</div>
              <div className="text-yellow-400 text-xs">{p.ease}</div>
              <div className="text-purple-400 text-xs">{p.seo}</div>
              <div className="text-gray-400 text-xs">{p.best}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎯 Curation Tips</h2>
            {curationTips.map((t, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{t.tip}</span>
                <span className="text-gray-400 text-xs ml-1">- {t.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔄 Updating</h2>
            {updatingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Avoid</h2>
            {commonMistakes.map((m, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-red-400 text-xs">✗ {m.mistake}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}