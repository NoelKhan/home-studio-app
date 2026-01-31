'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface ProductCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  lightingSetup: string;
  background: string;
  settings: { setting: string; value: string }[];
  tips: string[];
}

export default function ProductPhotoPage() {
  const [selectedCategory, setSelectedCategory] = useState('general');

  const categories: ProductCategory[] = [
    {
      id: 'general',
      name: 'General Products',
      icon: '📦',
      description: 'Standard product photography for e-commerce and catalogs.',
      lightingSetup: '2-3 softboxes or light tent',
      background: 'White seamless or infinity curve',
      settings: [
        { setting: 'Aperture', value: 'f/8 - f/11' },
        { setting: 'ISO', value: '100' },
        { setting: 'WB', value: '5500K (daylight) or custom' },
        { setting: 'Focus', value: 'Manual + Live View' }
      ],
      tips: [
        'Use a light tent for easy, even lighting',
        'Shoot tethered to check focus',
        'Multiple angles: front, 3/4, detail shots',
        'Leave room for cropping'
      ]
    },
    {
      id: 'reflective',
      name: 'Reflective Products',
      icon: '🥄',
      description: 'Metal, glass, chrome - surfaces that show everything.',
      lightingSetup: 'Large diffused light sources, black cards',
      background: 'White, black, or gradient',
      settings: [
        { setting: 'Aperture', value: 'f/11 - f/16' },
        { setting: 'ISO', value: '100' },
        { setting: 'Polarizer', value: 'Often helpful' },
        { setting: 'Exposure', value: 'Bracket +/- 1 stop' }
      ],
      tips: [
        'You photograph the light source, not the product',
        'Larger light sources = larger, softer reflections',
        'Black cards create definition and contrast',
        'Work in a dark room to control reflections'
      ]
    },
    {
      id: 'jewelry',
      name: 'Jewelry',
      icon: '💎',
      description: 'Rings, necklaces, watches - small and reflective.',
      lightingSetup: 'Light tent + accent light for sparkle',
      background: 'White, black, or textured surface',
      settings: [
        { setting: 'Aperture', value: 'f/11 - f/16' },
        { setting: 'Macro', value: 'Extension tubes or macro lens' },
        { setting: 'Focus Stack', value: 'Often required' },
        { setting: 'Tripod', value: 'Essential' }
      ],
      tips: [
        'Use modeling clay to position pieces',
        'Clean with microfiber before every shot',
        'Add a small light for gem sparkle',
        'Focus stack for full sharpness'
      ]
    },
    {
      id: 'clothing',
      name: 'Clothing & Apparel',
      icon: '👕',
      description: 'Flat lay, on mannequin, or ghost mannequin.',
      lightingSetup: 'Large soft overhead + side fills',
      background: 'White for e-commerce, styled for lifestyle',
      settings: [
        { setting: 'Aperture', value: 'f/8 - f/11' },
        { setting: 'Shooting Angle', value: 'Perpendicular to surface' },
        { setting: 'WB', value: 'Custom for accurate colors' },
        { setting: 'Tethered', value: 'Recommended' }
      ],
      tips: [
        'Steam/iron everything before shooting',
        'Use clips and pins to shape garments',
        'Ghost mannequin requires multiple shots + compositing',
        'Color accuracy is critical - use gray card'
      ]
    },
    {
      id: 'food',
      name: 'Food Photography',
      icon: '🍔',
      description: 'Restaurant menus, cookbooks, social media.',
      lightingSetup: 'Natural window light or single softbox',
      background: 'Wood, marble, or textured surfaces',
      settings: [
        { setting: 'Aperture', value: 'f/2.8 - f/5.6 (shallow DOF trend)' },
        { setting: 'Angle', value: '45° or overhead (flat lay)' },
        { setting: 'WB', value: 'Slightly warm' },
        { setting: 'Speed', value: 'Work fast - food wilts!' }
      ],
      tips: [
        'Use food styling tricks (oil, water spray)',
        'Fresh ingredients photograph better',
        'Natural light is most flattering',
        'Props and surfaces tell the story'
      ]
    },
    {
      id: 'electronics',
      name: 'Electronics',
      icon: '📱',
      description: 'Phones, laptops, gadgets with screens.',
      lightingSetup: 'Soft lighting, often tent or strip boxes',
      background: 'White, black, or gradient',
      settings: [
        { setting: 'Aperture', value: 'f/8 - f/11' },
        { setting: 'Screen', value: 'Display mockup in post' },
        { setting: 'Polarizer', value: 'Reduce screen glare' },
        { setting: 'Dust', value: 'Clean obsessively' }
      ],
      tips: [
        'Screens are added in post (composite)',
        'Fingerprints and dust show everything',
        'Use gloves when handling',
        'Multiple exposures for screen + body'
      ]
    }
  ];

  const currentCategory = categories.find(c => c.id === selectedCategory) || categories[0];

  const diySetups = [
    {
      name: 'Window Light Setup',
      cost: '$0 - $20',
      items: ['Large window (north-facing ideal)', 'White foam board reflector', 'White poster board background', 'Table'],
      quality: '⭐⭐⭐⭐'
    },
    {
      name: 'DIY Light Tent',
      cost: '$10 - $30',
      items: ['Cardboard box', 'White tissue paper (sides)', 'White poster board (bottom)', 'Desk lamps (2-3)'],
      quality: '⭐⭐⭐'
    },
    {
      name: 'Continuous Light Kit',
      cost: '$50 - $150',
      items: ['2x Softbox lights (LED)', 'Light stands', 'White/black backdrops', 'Shooting table'],
      quality: '⭐⭐⭐⭐'
    },
    {
      name: 'Professional Flash Kit',
      cost: '$200 - $500',
      items: ['2-3 Speedlites', 'Wireless triggers', 'Softboxes/umbrellas', 'Backdrop system'],
      quality: '⭐⭐⭐⭐⭐'
    }
  ];

  const imageRequirements = [
    { platform: 'Amazon', size: '2000x2000px', background: 'Pure white (RGB 255,255,255)', format: 'JPEG/PNG' },
    { platform: 'eBay', size: '1600x1600px', background: 'White or light gray', format: 'JPEG' },
    { platform: 'Etsy', size: '2000x2000px', background: 'Any (lifestyle encouraged)', format: 'JPEG/PNG/GIF' },
    { platform: 'Shopify', size: '2048x2048px', background: 'Consistent across store', format: 'JPEG/PNG' },
    { platform: 'Instagram', size: '1080x1080px', background: 'Any (styled preferred)', format: 'JPEG' }
  ];

  const shootingChecklist = [
    { task: 'Clean product thoroughly', category: 'Prep' },
    { task: 'Set up lights and test exposure', category: 'Setup' },
    { task: 'Custom white balance with gray card', category: 'Setup' },
    { task: 'Tether camera to computer', category: 'Setup' },
    { task: 'Main hero shot (front)', category: 'Shots' },
    { task: '3/4 angle shot', category: 'Shots' },
    { task: 'Back view', category: 'Shots' },
    { task: 'Detail/texture shots', category: 'Shots' },
    { task: 'Scale reference (with hand or object)', category: 'Shots' },
    { task: 'Lifestyle/in-use shot', category: 'Shots' },
    { task: 'Backup files to second location', category: 'Post' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Product Photography</h1>
        <p className="text-gray-400 mb-8">Professional product shots for e-commerce and marketing</p>

        {/* Category Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 ring-2 ring-blue-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{cat.icon}</div>
              <div className="text-xs font-medium">{cat.name}</div>
            </button>
          ))}
        </div>

        {/* Selected Category Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center text-3xl">
              {currentCategory.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentCategory.name}</h2>
              <p className="text-gray-400">{currentCategory.description}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-700/50 rounded-lg p-3">
              <div className="text-sm text-gray-400 mb-1">💡 Lighting</div>
              <div className="text-sm">{currentCategory.lightingSetup}</div>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-3">
              <div className="text-sm text-gray-400 mb-1">🖼️ Background</div>
              <div className="text-sm">{currentCategory.background}</div>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-3">
              <div className="text-sm text-gray-400 mb-1">⚙️ Key Settings</div>
              <div className="text-sm font-mono">{currentCategory.settings[0].value}</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Settings */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-3">⚙️ Camera Settings</h3>
              <div className="space-y-2">
                {currentCategory.settings.map((s, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-400">{s.setting}</span>
                    <span className="font-mono">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-yellow-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-400 mb-3">💡 Pro Tips</h3>
              <ul className="space-y-2 text-sm">
                {currentCategory.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* DIY Setups */}
        <h2 className="text-2xl font-bold mb-4">🛠️ DIY Setup Options</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {diySetups.map((setup, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold">{setup.name}</h3>
                <span className="text-xs px-2 py-0.5 bg-green-900 text-green-400 rounded">{setup.cost}</span>
              </div>
              <ul className="text-sm text-gray-400 space-y-1 mb-3">
                {setup.items.map((item, j) => (
                  <li key={j}>• {item}</li>
                ))}
              </ul>
              <div className="text-sm">Quality: {setup.quality}</div>
            </div>
          ))}
        </div>

        {/* Platform Requirements */}
        <h2 className="text-2xl font-bold mb-4">📐 Platform Image Requirements</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <table className="w-full text-sm">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Platform</th>
                <th className="px-4 py-3 text-left">Size</th>
                <th className="px-4 py-3 text-left">Background</th>
                <th className="px-4 py-3 text-left">Format</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {imageRequirements.map((req, i) => (
                <tr key={i}>
                  <td className="px-4 py-3 font-medium">{req.platform}</td>
                  <td className="px-4 py-3 font-mono text-blue-400">{req.size}</td>
                  <td className="px-4 py-3 text-gray-400">{req.background}</td>
                  <td className="px-4 py-3">{req.format}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Shooting Checklist */}
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">✅ Shooting Checklist</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {['Prep', 'Setup', 'Shots', 'Post'].map(category => (
              <div key={category}>
                <h3 className="font-semibold text-purple-400 mb-2">{category}</h3>
                <ul className="space-y-2 text-sm">
                  {shootingChecklist.filter(item => item.category === category || 
                    (category === 'Shots' && item.category === 'Shots')).map((item, i) => (
                    <li key={i} className="flex gap-2 text-gray-300">
                      <span>☐</span>
                      {item.task}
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
