'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PresetCreatorPage() {
  const presetTypes = [
    { type: 'Base Correction', use: 'Starting point for all edits', adjusts: 'Lens, profile, defaults' },
    { type: 'Style Preset', use: 'Signature look', adjusts: 'Color, tone, curves' },
    { type: 'Genre Specific', use: 'Portrait, landscape, etc.', adjusts: 'Targeted adjustments' },
    { type: 'Quick Fix', use: 'Common problems', adjusts: 'Single issues' },
    { type: 'Export Preset', use: 'Consistent output', adjusts: 'Size, format, naming' }
  ];

  const creationSteps = [
    { step: 1, action: 'Edit image to desired look' },
    { step: 2, action: 'Note which adjustments are universal' },
    { step: 3, action: 'Create new preset' },
    { step: 4, action: 'Choose settings to include' },
    { step: 5, action: 'Name descriptively' },
    { step: 6, action: 'Test on variety of images' },
    { step: 7, action: 'Refine as needed' },
    { step: 8, action: 'Organize into folders' }
  ];

  const whatToInclude = [
    { include: 'Tone Curve', when: 'Part of your style', typical: 'Yes' },
    { include: 'Color/HSL', when: 'Signature color look', typical: 'Often' },
    { include: 'Split Toning', when: 'Consistent mood', typical: 'Style presets' },
    { include: 'Sharpening', when: 'Universal values', typical: 'Sometimes' },
    { include: 'Noise Reduction', when: 'Universal values', typical: 'Rarely' },
    { include: 'Lens Corrections', when: 'Always want applied', typical: 'Base preset' },
    { include: 'Exposure', when: 'Almost never', typical: 'No' },
    { include: 'White Balance', when: 'Rarely', typical: 'No' }
  ];

  const organizationTips = [
    'Use numbered prefixes (01_, 02_)',
    'Group by style or use case',
    'Include version numbers',
    'Create folder structure',
    'Name clearly and consistently',
    'Document what each does',
    'Back up your presets',
    'Sync across devices'
  ];

  const sellingPresets = [
    { platform: 'Gumroad', fee: '5-10%', ease: 'Easy', features: 'Simple storefront' },
    { platform: 'Etsy', fee: '6.5%+', ease: 'Easy', features: 'Large marketplace' },
    { platform: 'Own Website', fee: 'Payment processor', ease: 'Medium', features: 'Full control' },
    { platform: 'Creative Market', fee: '40%', ease: 'Medium', features: 'Designer marketplace' }
  ];

  const packagingTips = [
    'Include installation instructions',
    'Provide before/after examples',
    'Show on variety of images',
    'Include PDF guide',
    'Offer mobile + desktop versions',
    'Consider video tutorials',
    'Provide support contact',
    'Set realistic expectations'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Preset Creation Guide</h1>
        <p className="text-gray-400 mb-8">Build and organize custom Lightroom presets</p>

        <h2 className="text-2xl font-bold mb-4">📦 Preset Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {presetTypes.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{p.type}</h3>
              <p className="text-sm text-gray-400">{p.use}</p>
              <p className="text-xs text-blue-400 mt-1">Adjusts: {p.adjusts}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📋 Creation Steps</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {creationSteps.map((s) => (
            <div key={s.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[160px]">
              <div className="w-7 h-7 rounded-full bg-purple-600 flex items-center justify-center font-bold text-sm mb-2">{s.step}</div>
              <p className="text-sm">{s.action}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">✅ What to Include</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-4 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Setting</div><div>When to Include</div><div>Typical?</div><div></div>
          </div>
          {whatToInclude.map((w, i) => (
            <div key={i} className="grid grid-cols-4 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-blue-400">{w.include}</div>
              <div className="text-gray-400">{w.when}</div>
              <div className={w.typical === 'Yes' || w.typical === 'Often' ? 'text-green-400' : w.typical === 'No' || w.typical === 'Rarely' ? 'text-red-400' : 'text-yellow-400'}>{w.typical}</div>
              <div></div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">💰 Selling Platforms</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {sellingPresets.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{s.platform}</h3>
              <p className="text-sm text-yellow-400">Fee: {s.fee}</p>
              <p className="text-xs text-gray-400">{s.features}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📁 Organization</h2>
            {organizationTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📦 Packaging for Sale</h2>
            {packagingTips.map((p, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{p}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}