'use client';

import Link from 'next/link';
import { useState } from 'react';

interface BeforeAfter {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeSettings: string;
  afterSettings: string;
  techniques: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tools: string[];
}

const EXAMPLES: BeforeAfter[] = [
  {
    id: '1',
    title: 'Basic Portrait Enhancement',
    category: 'Portrait',
    description: 'Transform a flat, underexposed portrait into a vibrant, professional image',
    beforeSettings: 'Straight out of camera, auto white balance, slightly underexposed',
    afterSettings: 'Exposure +0.5, Contrast +15, Highlights -20, Shadows +30, Clarity +10',
    techniques: [
      'Increase exposure to brighten overall image',
      'Lift shadows to reveal face details',
      'Pull down highlights to recover skin detail',
      'Add subtle clarity for sharpness',
      'Warm up white balance slightly'
    ],
    difficulty: 'beginner',
    tools: ['Lightroom', 'Camera RAW', 'Snapseed']
  },
  {
    id: '2',
    title: 'Skin Retouching',
    category: 'Portrait',
    description: 'Clean skin while maintaining natural texture and pores',
    beforeSettings: 'Raw image with visible blemishes and uneven skin tone',
    afterSettings: 'Spot healing, frequency separation, dodge & burn',
    techniques: [
      'Use spot healing for individual blemishes',
      'Frequency separation to smooth texture',
      'Dodge and burn for contouring',
      'Keep texture visible - avoid plastic look',
      'Work at 100% zoom for precision'
    ],
    difficulty: 'intermediate',
    tools: ['Photoshop', 'Affinity Photo', 'GIMP']
  },
  {
    id: '3',
    title: 'Product White Background',
    category: 'Product',
    description: 'Create clean, pure white background for e-commerce product shots',
    beforeSettings: 'Gray-ish background, product shadows visible',
    afterSettings: 'Pure white (#FFFFFF) background, clean edges, slight shadow',
    techniques: [
      'Use curves to push background to pure white',
      'Select product with pen tool or subject selection',
      'Add subtle drop shadow for depth',
      'Check histogram - background should clip white',
      'Color correct product to match reality'
    ],
    difficulty: 'beginner',
    tools: ['Photoshop', 'Canva', 'Remove.bg']
  },
  {
    id: '4',
    title: 'Dramatic Portrait Lighting',
    category: 'Portrait',
    description: 'Add dramatic lighting effects in post-production',
    beforeSettings: 'Flat, evenly lit portrait',
    afterSettings: 'High contrast, dramatic shadows, color grading',
    techniques: [
      'Create vignette to draw attention to subject',
      'Use radial filter to simulate light falloff',
      'Increase contrast in midtones',
      'Add color grading (teal shadows, orange highlights)',
      'Sharpen eyes and reduce elsewhere'
    ],
    difficulty: 'intermediate',
    tools: ['Lightroom', 'Capture One', 'Luminar']
  },
  {
    id: '5',
    title: 'Background Blur Enhancement',
    category: 'Portrait',
    description: 'Enhance shallow depth of field when lens bokeh is insufficient',
    beforeSettings: 'f/5.6 with distracting background elements',
    afterSettings: 'Smooth, creamy background blur with sharp subject',
    techniques: [
      'Select subject using AI selection or pen tool',
      'Apply lens blur to background',
      'Feather selection edges for natural transition',
      'Add slight vignette',
      'Maintain focus on eyes'
    ],
    difficulty: 'intermediate',
    tools: ['Photoshop', 'Affinity Photo', 'Luminar AI']
  },
  {
    id: '6',
    title: 'Color Correction Basics',
    category: 'All',
    description: 'Fix color cast from mixed lighting or wrong white balance',
    beforeSettings: 'Yellow/orange color cast from tungsten lighting',
    afterSettings: 'Neutral, natural colors with proper skin tones',
    techniques: [
      'Use eyedropper on neutral gray/white area',
      'Adjust temperature slider (cooler for tungsten)',
      'Fine-tune tint for green/magenta balance',
      'Check skin tones against reference',
      'Use HSL to target specific color issues'
    ],
    difficulty: 'beginner',
    tools: ['Lightroom', 'Camera RAW', 'DaVinci Resolve']
  },
  {
    id: '7',
    title: 'Eye Enhancement',
    category: 'Portrait',
    description: 'Make eyes pop without looking unnatural',
    beforeSettings: 'Dull, underlit eyes lacking definition',
    afterSettings: 'Bright, sharp eyes with natural catchlights',
    techniques: [
      'Increase exposure on iris only',
      'Add subtle saturation to eye color',
      'Sharpen iris detail',
      'Brighten whites (carefully)',
      'Enhance existing catchlights'
    ],
    difficulty: 'beginner',
    tools: ['Lightroom', 'Photoshop', 'Snapseed']
  },
  {
    id: '8',
    title: 'Product Color Accuracy',
    category: 'Product',
    description: 'Ensure product colors match real life for e-commerce',
    beforeSettings: 'Color shift from lighting, incorrect representation',
    afterSettings: 'Accurate colors matching physical product',
    techniques: [
      'Shoot with color checker card',
      'Create custom camera profile',
      'Use reference product photo',
      'Adjust individual colors in HSL',
      'Check on calibrated monitor'
    ],
    difficulty: 'advanced',
    tools: ['Lightroom', 'Capture One', 'X-Rite ColorChecker']
  }
];

const difficultyColors = {
  beginner: 'bg-green-600',
  intermediate: 'bg-yellow-600',
  advanced: 'bg-red-600'
};

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedExample, setSelectedExample] = useState<BeforeAfter | null>(null);
  const [showBefore, setShowBefore] = useState(true);

  const categories = [...new Set(EXAMPLES.map(e => e.category))];
  const filteredExamples = selectedCategory
    ? EXAMPLES.filter(e => e.category === selectedCategory)
    : EXAMPLES;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">🎨 Before/After Gallery</h1>
          <p className="text-gray-300">Editing tutorials and techniques for home studio photos</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded font-semibold transition ${
              selectedCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
            }`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Examples Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {filteredExamples.map(example => (
            <div 
              key={example.id}
              onClick={() => setSelectedExample(example)}
              className="bg-slate-700 rounded-lg border border-slate-600 overflow-hidden cursor-pointer hover:border-blue-500 transition"
            >
              {/* Preview Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-2">🖼️</div>
                  <p className="text-gray-400 text-sm">Click to view tutorial</p>
                </div>
                <span className={`absolute top-3 right-3 ${difficultyColors[example.difficulty]} px-2 py-1 rounded text-xs text-white font-semibold capitalize`}>
                  {example.difficulty}
                </span>
              </div>
              
              <div className="p-4">
                <h3 className="text-white font-bold text-lg mb-1">{example.title}</h3>
                <p className="text-gray-400 text-sm mb-2">{example.description}</p>
                <div className="flex flex-wrap gap-1">
                  {example.tools.slice(0, 3).map((tool, i) => (
                    <span key={i} className="bg-slate-800 text-gray-300 px-2 py-1 rounded text-xs">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Example Modal */}
        {selectedExample && (
          <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-slate-800 border-b border-slate-700 p-4 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">{selectedExample.title}</h2>
                <button 
                  onClick={() => setSelectedExample(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="p-6">
                {/* Before/After Toggle */}
                <div className="mb-6">
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={() => setShowBefore(true)}
                      className={`px-6 py-2 rounded font-semibold ${showBefore ? 'bg-red-600 text-white' : 'bg-slate-700 text-gray-300'}`}
                    >
                      Before
                    </button>
                    <button
                      onClick={() => setShowBefore(false)}
                      className={`px-6 py-2 rounded font-semibold ${!showBefore ? 'bg-green-600 text-white' : 'bg-slate-700 text-gray-300'}`}
                    >
                      After
                    </button>
                  </div>

                  {/* Image Placeholder */}
                  <div className={`h-64 rounded-lg flex items-center justify-center ${showBefore ? 'bg-gradient-to-br from-red-900 to-slate-800' : 'bg-gradient-to-br from-green-900 to-slate-800'}`}>
                    <div className="text-center">
                      <div className="text-6xl mb-2">{showBefore ? '📷' : '✨'}</div>
                      <p className="text-white font-semibold">{showBefore ? 'Before' : 'After'}</p>
                      <p className="text-gray-400 text-sm mt-2">
                        {showBefore ? selectedExample.beforeSettings : selectedExample.afterSettings}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Techniques */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-3">Step-by-Step Techniques</h3>
                  <ol className="space-y-3">
                    {selectedExample.techniques.map((technique, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                          {i + 1}
                        </span>
                        <span className="text-gray-300">{technique}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Tools */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-3">Recommended Tools</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedExample.tools.map((tool, i) => (
                      <span key={i} className="bg-slate-700 text-gray-200 px-3 py-2 rounded">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Difficulty */}
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Difficulty:</span>
                  <span className={`${difficultyColors[selectedExample.difficulty]} px-3 py-1 rounded text-white font-semibold capitalize`}>
                    {selectedExample.difficulty}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Editing Tips */}
        <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
          <h2 className="text-xl font-bold text-white mb-4">💡 General Editing Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">Always Shoot RAW</h3>
              <p className="text-gray-400 text-sm">RAW files give you maximum flexibility for exposure and color correction in post.</p>
            </div>
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">Non-Destructive Editing</h3>
              <p className="text-gray-400 text-sm">Use adjustment layers and smart objects so you can always go back.</p>
            </div>
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">Calibrate Your Monitor</h3>
              <p className="text-gray-400 text-sm">Colors look different on every screen - calibration ensures accuracy.</p>
            </div>
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">Less is More</h3>
              <p className="text-gray-400 text-sm">Subtle edits often look more professional than heavy processing.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
