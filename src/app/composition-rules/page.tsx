'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface CompositionRule {
  id: string;
  name: string;
  icon: string;
  description: string;
  howTo: string[];
  when: string;
  examples: string[];
}

export default function CompositionRulesPage() {
  const [selectedRule, setSelectedRule] = useState('thirds');

  const compositionRules: CompositionRule[] = [
    {
      id: 'thirds',
      name: 'Rule of Thirds',
      icon: '🔲',
      description: 'Divide frame into 9 equal parts with two horizontal and two vertical lines. Place subjects at intersections or along lines.',
      howTo: [
        'Enable grid overlay in camera',
        'Place horizon on top or bottom third line',
        'Position subject\'s eyes at upper intersection',
        'Align vertical subjects with vertical lines'
      ],
      when: 'Most photos, especially landscapes and portraits',
      examples: ['Horizon on lower third, sky emphasis', 'Subject at right intersection, looking left', 'Tree along left vertical line']
    },
    {
      id: 'leading',
      name: 'Leading Lines',
      icon: '↗️',
      description: 'Use natural or man-made lines to guide the viewer\'s eye through the image toward the subject.',
      howTo: [
        'Look for roads, fences, rivers, shadows',
        'Start lines from corners or edges',
        'Lead toward your main subject',
        'Diagonal lines are most dynamic'
      ],
      when: 'Landscapes, architecture, street photography',
      examples: ['Road leading to mountain', 'Railway tracks to sunset', 'Fence line to subject']
    },
    {
      id: 'symmetry',
      name: 'Symmetry & Patterns',
      icon: '🔄',
      description: 'Create balance through mirror-like symmetry or break patterns for visual interest.',
      howTo: [
        'Find reflections in water or glass',
        'Center subject for perfect symmetry',
        'Look for repeating architectural elements',
        'Break symmetry intentionally for tension'
      ],
      when: 'Architecture, reflections, abstract, product photography',
      examples: ['Building reflected in water', 'Doorway symmetry', 'Pattern of windows with one open']
    },
    {
      id: 'framing',
      name: 'Natural Framing',
      icon: '🖼️',
      description: 'Use elements in the scene to create a frame-within-a-frame around your subject.',
      howTo: [
        'Use doorways, arches, windows',
        'Use tree branches, foliage',
        'Foreground elements create depth',
        'Frame doesn\'t need to be complete'
      ],
      when: 'Portraits, landscapes, architecture',
      examples: ['Subject through archway', 'Face framed by leaves', 'View through window']
    },
    {
      id: 'negative',
      name: 'Negative Space',
      icon: '⬜',
      description: 'Leave empty space around subject to create breathing room and emphasize the subject.',
      howTo: [
        'Place subject in one third of frame',
        'Leave space in direction subject faces/moves',
        'Use sky, walls, water as negative space',
        'Less is often more'
      ],
      when: 'Minimalist, portraits, product, editorial',
      examples: ['Bird against plain sky', 'Runner with space ahead', 'Product on white background']
    },
    {
      id: 'depth',
      name: 'Depth & Layers',
      icon: '🔲',
      description: 'Create sense of three dimensions by including foreground, middle ground, and background elements.',
      howTo: [
        'Find interesting foreground elements',
        'Place subject in middle ground',
        'Use wide angle lens to emphasize',
        'Different focus planes add depth'
      ],
      when: 'Landscapes, environmental portraits, travel',
      examples: ['Flowers in front, person middle, mountain back', 'Rocks, lake, mountains layers']
    },
    {
      id: 'golden',
      name: 'Golden Ratio',
      icon: '🐚',
      description: 'Based on 1:1.618 ratio found in nature. More sophisticated than rule of thirds.',
      howTo: [
        'Place subject at golden spiral focal point',
        'Curves follow spiral pattern',
        'Similar to thirds but slightly different placement',
        'Found in shells, flowers, galaxies'
      ],
      when: 'Fine art, portraits, nature photography',
      examples: ['Face at spiral center', 'Flower following spiral curve']
    },
    {
      id: 'triangle',
      name: 'Triangles',
      icon: '🔺',
      description: 'Create triangular shapes within the frame for stability and visual interest.',
      howTo: [
        'Position three elements forming triangle',
        'Use implied lines between subjects',
        'Mountains and architecture naturally form triangles',
        'Group portraits in triangular arrangement'
      ],
      when: 'Group photos, architecture, landscapes',
      examples: ['Three friends arranged in triangle', 'Mountain peak composition']
    },
    {
      id: 'diagonal',
      name: 'Diagonals',
      icon: '↘️',
      description: 'Diagonal lines create dynamic energy and movement compared to horizontal/vertical.',
      howTo: [
        'Tilt camera for Dutch angle',
        'Find naturally diagonal elements',
        'Stairs, shadows, roads at angle',
        'Adds tension and dynamism'
      ],
      when: 'Action, sports, dynamic scenes, creative',
      examples: ['Stairs diagonally across frame', 'Runner on diagonal path']
    },
    {
      id: 'fill',
      name: 'Fill the Frame',
      icon: '🔍',
      description: 'Get close to eliminate distractions and focus entirely on your subject.',
      howTo: [
        'Move closer or use longer lens',
        'Eliminate unnecessary elements',
        'Focus on details and textures',
        'Works great for portraits and macro'
      ],
      when: 'Portraits, macro, details, emotions',
      examples: ['Face filling entire frame', 'Flower petals edge-to-edge']
    },
    {
      id: 'odd',
      name: 'Rule of Odds',
      icon: '🎲',
      description: 'Odd numbers of elements (3, 5, 7) are more visually appealing than even numbers.',
      howTo: [
        'Group subjects in threes or fives',
        'Remove or add elements to make odd',
        'Works for any type of subject',
        'Creates natural balance'
      ],
      when: 'Still life, groups, product photography',
      examples: ['Three apples in bowl', 'Five friends in photo']
    },
    {
      id: 'break',
      name: 'Break the Rules',
      icon: '💥',
      description: 'Once you know the rules, break them intentionally for creative effect.',
      howTo: [
        'Center subject for symmetry/confrontation',
        'Put subject at edge looking out',
        'Crop tightly, unconventionally',
        'Make it intentional, not accidental'
      ],
      when: 'Creative, artistic, storytelling',
      examples: ['Subject dead center for impact', 'Intentional rule violation for effect']
    }
  ];

  const currentRule = compositionRules.find(r => r.id === selectedRule) || compositionRules[0];

  const perspectiveAngles = [
    { angle: 'Eye Level', effect: 'Natural, relatable, standard', use: 'Portraits, everyday shots' },
    { angle: 'Low Angle', effect: 'Power, dominance, heroic', use: 'Make subjects look larger/important' },
    { angle: 'High Angle', effect: 'Vulnerability, overview, diminishing', use: 'Make subjects look smaller/weaker' },
    { angle: 'Bird\'s Eye', effect: 'Abstract, patterns, overview', use: 'Landscapes, patterns, flat lays' },
    { angle: 'Worm\'s Eye', effect: 'Dramatic, unusual, towering', use: 'Architecture, trees, dramatic effect' },
    { angle: 'Dutch Angle', effect: 'Unease, tension, dynamic', use: 'Creative, action, disorientation' }
  ];

  const cropAspectRatios = [
    { ratio: '3:2', description: 'Standard DSLR ratio', feel: 'Classic, photographic' },
    { ratio: '4:3', description: 'Micro 4/3, phones', feel: 'Balanced, compact' },
    { ratio: '1:1', description: 'Square, Instagram', feel: 'Modern, focused, social' },
    { ratio: '16:9', description: 'Cinematic, video', feel: 'Wide, dramatic, panoramic' },
    { ratio: '4:5', description: 'Instagram portrait', feel: 'Vertical, portrait-friendly' },
    { ratio: '2:3', description: 'Vertical 3:2', feel: 'Portrait orientation' }
  ];

  const commonMistakes = [
    { mistake: 'Centering everything', fix: 'Use rule of thirds for off-center placement' },
    { mistake: 'Horizon through middle', fix: 'Place horizon on upper or lower third' },
    { mistake: 'Cutting off limbs at joints', fix: 'Crop mid-limb, never at joints (wrists, knees, ankles)' },
    { mistake: 'Mergers (poles from heads)', fix: 'Check background before shooting, move slightly' },
    { mistake: 'Too much dead space', fix: 'Fill frame with intention, every element should add value' },
    { mistake: 'Subject too small', fix: 'Get closer, use longer lens, crop tighter' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Composition Rules</h1>
        <p className="text-gray-400 mb-8">Design your images with intention and impact</p>

        {/* Rule Selector */}
        <div className="flex flex-wrap gap-2 mb-8">
          {compositionRules.map(rule => (
            <button
              key={rule.id}
              onClick={() => setSelectedRule(rule.id)}
              className={`px-3 py-2 rounded-lg text-sm transition-all ${
                selectedRule === rule.id
                  ? 'bg-blue-600 ring-2 ring-blue-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <span className="mr-1">{rule.icon}</span>
              {rule.name}
            </button>
          ))}
        </div>

        {/* Selected Rule Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-blue-900/50 flex items-center justify-center text-3xl">
              {currentRule.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentRule.name}</h2>
              <p className="text-gray-400">{currentRule.description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* How To */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-green-400 mb-3">📋 How to Apply</h3>
              <ol className="space-y-2 text-sm">
                {currentRule.howTo.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-green-400">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Examples */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-purple-400 mb-3">📸 Examples</h3>
              <ul className="space-y-2 text-sm">
                {currentRule.examples.map((example, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-purple-400">•</span>
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-blue-900/30 rounded-lg p-3">
            <span className="text-blue-400 font-semibold">🎯 Best For: </span>
            {currentRule.when}
          </div>
        </div>

        {/* Perspective Angles */}
        <h2 className="text-2xl font-bold mb-4">📐 Perspective & Camera Angles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {perspectiveAngles.map((angle, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400 mb-2">{angle.angle}</h3>
              <p className="text-sm text-gray-400 mb-2">{angle.effect}</p>
              <p className="text-xs text-blue-400">Use: {angle.use}</p>
            </div>
          ))}
        </div>

        {/* Aspect Ratios */}
        <h2 className="text-2xl font-bold mb-4">📏 Crop & Aspect Ratios</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {cropAspectRatios.map((ratio, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-blue-400">{ratio.ratio}</h3>
                <div 
                  className="bg-gray-600 border-2 border-blue-400"
                  style={{ 
                    width: '40px', 
                    height: ratio.ratio === '1:1' ? '40px' : 
                            ratio.ratio === '16:9' ? '22.5px' :
                            ratio.ratio === '3:2' ? '26.67px' :
                            ratio.ratio === '4:3' ? '30px' :
                            ratio.ratio === '4:5' ? '50px' :
                            '60px'
                  }}
                />
              </div>
              <p className="text-sm text-gray-400 mb-1">{ratio.description}</p>
              <p className="text-xs text-gray-500">{ratio.feel}</p>
            </div>
          ))}
        </div>

        {/* Common Mistakes */}
        <h2 className="text-2xl font-bold mb-4">⚠️ Common Composition Mistakes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {commonMistakes.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 border-l-4 border-red-500">
              <p className="text-sm text-red-400 mb-2">❌ {item.mistake}</p>
              <p className="text-sm text-green-400">✓ {item.fix}</p>
            </div>
          ))}
        </div>

        {/* Quick Reference */}
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚡ Quick Composition Checklist</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <h3 className="font-semibold text-blue-400">Before Shooting</h3>
              <ul className="mt-2 space-y-1 text-gray-300">
                <li>☐ What&apos;s my subject?</li>
                <li>☐ What should I exclude?</li>
                <li>☐ What angle is best?</li>
                <li>☐ Grid enabled?</li>
              </ul>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <h3 className="font-semibold text-green-400">While Composing</h3>
              <ul className="mt-2 space-y-1 text-gray-300">
                <li>☐ Rule of thirds placement</li>
                <li>☐ Check edges and corners</li>
                <li>☐ Background distractions?</li>
                <li>☐ Leading lines present?</li>
              </ul>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <h3 className="font-semibold text-yellow-400">Ask Yourself</h3>
              <ul className="mt-2 space-y-1 text-gray-300">
                <li>☐ Where does eye go first?</li>
                <li>☐ Is there depth?</li>
                <li>☐ What&apos;s the story?</li>
                <li>☐ Can I simplify?</li>
              </ul>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <h3 className="font-semibold text-purple-400">After Shooting</h3>
              <ul className="mt-2 space-y-1 text-gray-300">
                <li>☐ Try different crop</li>
                <li>☐ Horizontal vs vertical</li>
                <li>☐ Would tighter work?</li>
                <li>☐ Straighten if needed</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
