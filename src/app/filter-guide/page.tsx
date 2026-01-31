'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface FilterType {
  id: string;
  name: string;
  icon: string;
  description: string;
  when: string;
  effect: string;
  sizes: string;
  priceRange: string;
  brands: string[];
  tips: string[];
}

export default function FilterGuidePage() {
  const [selectedFilter, setSelectedFilter] = useState('uv');

  const filterTypes: FilterType[] = [
    {
      id: 'uv',
      name: 'UV / Clear / Protection',
      icon: '🛡️',
      description: 'Transparent filter primarily used to protect the front lens element from dust, moisture, fingerprints, and scratches.',
      when: 'Always (for protection) or never (purist approach)',
      effect: 'No optical effect in digital photography. Peace of mind protection.',
      sizes: 'Match your lens filter thread (52mm, 58mm, 67mm common)',
      priceRange: '$10-50 (cheap), $50-150 (quality multi-coated)',
      brands: ['B+W', 'Hoya', 'Tiffen', 'K&F Concept'],
      tips: [
        'Buy multi-coated to reduce flare',
        'Cheap filters can degrade image quality',
        'Some argue protection isn\'t worth quality loss',
        'Essential for harsh environments (beach, dust)'
      ]
    },
    {
      id: 'polarizer',
      name: 'Circular Polarizer (CPL)',
      icon: '🌈',
      description: 'Reduces reflections and glare, deepens blue skies, enhances color saturation. Rotate to adjust effect.',
      when: 'Landscapes, water shots, windows, foliage, blue sky emphasis',
      effect: 'Removes reflections, darkens sky, saturates colors. Loses ~1.5 stops of light.',
      sizes: 'Match your lens (buy for largest lens, use step-up rings)',
      priceRange: '$30-80 (decent), $100-200 (pro quality)',
      brands: ['B+W Kaesemann', 'Hoya HD3', 'Breakthrough Photography', 'NiSi'],
      tips: [
        'Works best at 90° to sun direction',
        'Don\'t use on ultra-wide (uneven sky effect)',
        'Rotate while looking through viewfinder',
        'Can\'t replicate effect fully in post'
      ]
    },
    {
      id: 'nd',
      name: 'Neutral Density (ND)',
      icon: '🕶️',
      description: 'Darkens entire scene evenly, allowing longer exposures or wider apertures in bright light.',
      when: 'Waterfalls, light trails, shallow DOF in daylight, video with proper shutter',
      effect: 'Reduces light without color cast. Enables slow shutter or wide aperture.',
      sizes: 'Match lens, or use square filter system',
      priceRange: '$20-60 (basic), $80-200 (quality), $200+ (variable)',
      brands: ['Lee Filters', 'NiSi', 'Breakthrough', 'B+W', 'Tiffen'],
      tips: [
        'ND8 = 3 stops, ND64 = 6 stops, ND1000 = 10 stops',
        'Variable ND convenient but can cause X-pattern',
        'Use Live View to compose with strong ND',
        'Cheap ND can add color cast'
      ]
    },
    {
      id: 'gnd',
      name: 'Graduated ND (GND)',
      icon: '🌅',
      description: 'Dark on top, clear on bottom. Balances bright sky with darker foreground.',
      when: 'Sunrise/sunset landscapes, high contrast sky/ground scenes',
      effect: 'Reduces exposure in sky while maintaining foreground. Replaces HDR bracketing.',
      sizes: 'Square/rectangular filters with holder system recommended',
      priceRange: '$50-100 (basic), $100-200 (quality glass)',
      brands: ['Lee', 'NiSi', 'Cokin', 'Formatt-Hitech'],
      tips: [
        'Soft-edge for uneven horizons (mountains)',
        'Hard-edge for flat horizons (ocean, plains)',
        'Position transition on horizon',
        'Can be replicated somewhat in post, but better in-camera'
      ]
    },
    {
      id: 'variable',
      name: 'Variable ND',
      icon: '🔄',
      description: 'Adjustable ND filter (typically 2-8 stops) by rotating outer ring. Convenient but compromises.',
      when: 'Run-and-gun video, travel, when you need flexibility',
      effect: 'Variable light reduction. May cause X-pattern at extremes.',
      sizes: 'Match lens (buy for largest, use step-down)',
      priceRange: '$30-80 (risky), $100-200 (decent), $200-400 (quality)',
      brands: ['Tiffen', 'PolarPro', 'SLR Magic', 'Gobe'],
      tips: [
        'Avoid cheapest options - color cast issues',
        'Stay within middle of range to avoid X-pattern',
        'Test before important shoots',
        'Great for video, acceptable for stills'
      ]
    },
    {
      id: 'close-up',
      name: 'Close-Up / Macro Filters',
      icon: '🔍',
      description: 'Screw-on diopter that reduces minimum focus distance. Budget macro alternative.',
      when: 'Macro shots without macro lens, flowers, small objects',
      effect: 'Allows closer focusing. Image quality varies (softness at edges).',
      sizes: 'Match lens thread',
      priceRange: '$15-40 (set), $50-100 (quality single)',
      brands: ['Canon 500D', 'Raynox DCR-250', 'NiSi', 'Hoya'],
      tips: [
        '+1, +2, +4 diopters can be stacked',
        'Canon 500D (77mm) is reference quality',
        'Use smaller apertures (f/8-11) for sharpness',
        'Two-element designs sharper than single'
      ]
    },
    {
      id: 'color',
      name: 'Color / Warming / Cooling',
      icon: '🎨',
      description: 'Adds color cast for creative effect or correction. Mostly obsolete with digital WB.',
      when: 'Creative effects, sunset enhancement, underwater correction',
      effect: 'Adds color tint. Mostly replaced by white balance adjustment.',
      sizes: 'Match lens thread or use gels',
      priceRange: '$10-30 (basic)',
      brands: ['Tiffen', 'Hoya', 'Cokin'],
      tips: [
        'Mostly obsolete - adjust WB in post instead',
        'Orange enhances sunset (can be faked)',
        'Blue cooling filters rarely needed',
        'Underwater color correction still useful (red filter)'
      ]
    },
    {
      id: 'star',
      name: 'Star / Cross Screen',
      icon: '✨',
      description: 'Creates star/cross effect on point light sources.',
      when: 'Night city scenes, Christmas lights, creative effects',
      effect: '4, 6, or 8-point star patterns from lights.',
      sizes: 'Match lens thread',
      priceRange: '$15-40',
      brands: ['Tiffen', 'Hoya', 'K&F Concept'],
      tips: [
        'Can be replicated in Photoshop',
        'Works best with small point lights',
        'Different line counts (4, 6, 8 point)',
        'Rotating filter changes star angle'
      ]
    }
  ];

  const currentFilter = filterTypes.find(f => f.id === selectedFilter) || filterTypes[0];

  const filterSizes = [
    { size: '52mm', lenses: 'Canon EF-S 18-55mm, 50mm f/1.8 (older)' },
    { size: '58mm', lenses: 'Canon EF-S 18-55mm (newer), 55-250mm, 50mm f/1.8 STM' },
    { size: '67mm', lenses: 'Canon EF-S 18-135mm, EF-S 10-18mm' },
    { size: '72mm', lenses: 'Canon EF 85mm f/1.8, EF 135mm f/2L' },
    { size: '77mm', lenses: 'Most L-series zooms, common pro standard' }
  ];

  const stepUpRings = {
    description: 'Metal rings that let you use larger filters on smaller lenses. Buy filters for your largest lens thread, then use step-up rings for smaller lenses.',
    example: 'If your largest lens is 67mm, buy 67mm filters. Use 58-67mm step-up ring for 58mm lenses.',
    tips: [
      'Step-up rings are cheap ($5-15)',
      'Buy full set covering your lens sizes',
      'Slight vignetting possible on ultra-wide',
      'Don\'t stack multiple rings'
    ]
  };

  const ndStopChart = [
    { nd: 'ND2', stops: '1', factor: '2x', use: 'Minimal, video' },
    { nd: 'ND4', stops: '2', factor: '4x', use: 'Bright day video' },
    { nd: 'ND8', stops: '3', factor: '8x', use: 'Shallow DOF in sun' },
    { nd: 'ND16', stops: '4', factor: '16x', use: 'Waterfalls (bright)' },
    { nd: 'ND64', stops: '6', factor: '64x', use: 'Waterfalls, clouds' },
    { nd: 'ND256', stops: '8', factor: '256x', use: 'Long exposure day' },
    { nd: 'ND1000', stops: '10', factor: '1000x', use: 'Very long exposure' }
  ];

  const essentialKit = [
    { filter: 'UV/Protector', need: 'Optional', reason: 'Protect expensive lenses in harsh conditions' },
    { filter: 'Circular Polarizer', need: 'Highly Recommended', reason: 'Can\'t replicate in post - must-have for landscapes' },
    { filter: 'ND8 or ND64', need: 'Situational', reason: 'Waterfalls, light trails, video in daylight' },
    { filter: 'Variable ND', need: 'Video shooters', reason: 'Essential for maintaining 180° shutter outdoors' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔮 Filter Guide</h1>
        <p className="text-gray-400 mb-8">Enhance your images with the right lens filters</p>

        {/* Filter Type Selector */}
        <div className="flex flex-wrap gap-2 mb-8">
          {filterTypes.map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                selectedFilter === filter.id
                  ? 'bg-purple-600 ring-2 ring-purple-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <span className="mr-1">{filter.icon}</span>
              {filter.name}
            </button>
          ))}
        </div>

        {/* Selected Filter Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-purple-900/50 flex items-center justify-center text-3xl">
              {currentFilter.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentFilter.name}</h2>
              <p className="text-gray-400">{currentFilter.description}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h4 className="font-semibold text-blue-400 mb-2">📅 When to Use</h4>
              <p className="text-sm">{currentFilter.when}</p>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h4 className="font-semibold text-green-400 mb-2">✨ Effect</h4>
              <p className="text-sm">{currentFilter.effect}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-400 mb-2">💰 Price Range</h4>
              <p className="text-sm">{currentFilter.priceRange}</p>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h4 className="font-semibold text-purple-400 mb-2">🏭 Recommended Brands</h4>
              <div className="flex flex-wrap gap-2">
                {currentFilter.brands.map((brand, i) => (
                  <span key={i} className="text-xs px-2 py-1 bg-gray-600 rounded">{brand}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-yellow-900/30 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-400 mb-2">💡 Tips</h4>
            <ul className="space-y-1 text-sm">
              {currentFilter.tips.map((tip, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-yellow-400">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ND Stop Chart */}
        <h2 className="text-2xl font-bold mb-4">📊 ND Filter Stop Reference</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <table className="w-full text-sm">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">ND Number</th>
                <th className="px-4 py-3 text-left">Stops</th>
                <th className="px-4 py-3 text-left">Light Factor</th>
                <th className="px-4 py-3 text-left">Typical Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {ndStopChart.map((nd, i) => (
                <tr key={i}>
                  <td className="px-4 py-3 font-mono font-medium">{nd.nd}</td>
                  <td className="px-4 py-3 text-blue-400">{nd.stops}</td>
                  <td className="px-4 py-3">{nd.factor}</td>
                  <td className="px-4 py-3 text-gray-400">{nd.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Filter Sizes */}
        <h2 className="text-2xl font-bold mb-4">📐 Common Filter Sizes for Canon Lenses</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {filterSizes.map((size, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="text-2xl font-bold text-blue-400 mb-2">{size.size}</div>
              <p className="text-sm text-gray-400">{size.lenses}</p>
            </div>
          ))}
        </div>

        {/* Step-Up Rings */}
        <h2 className="text-2xl font-bold mb-4">🔗 Step-Up Rings</h2>
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <p className="text-gray-300 mb-4">{stepUpRings.description}</p>
          <div className="bg-blue-900/30 rounded-lg p-3 mb-4">
            <strong className="text-blue-400">Example: </strong>
            <span className="text-gray-300">{stepUpRings.example}</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {stepUpRings.tips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-green-400">✓</span>
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Essential Kit */}
        <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">🎒 Essential Filter Kit</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {essentialKit.map((item, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold">{item.filter}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    item.need === 'Highly Recommended' ? 'bg-green-900 text-green-400' :
                    item.need === 'Optional' ? 'bg-gray-700 text-gray-400' :
                    'bg-yellow-900 text-yellow-400'
                  }`}>{item.need}</span>
                </div>
                <p className="text-sm text-gray-400">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
