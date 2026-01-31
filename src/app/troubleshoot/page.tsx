'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

interface TroubleshootItem {
  id: string;
  problem: string;
  symptoms: string[];
  causes: string[];
  solutions: string[];
  prevention: string;
  category: 'focus' | 'exposure' | 'color' | 'composition' | 'equipment' | 'lighting';
}

const TROUBLESHOOT_ITEMS: TroubleshootItem[] = [
  {
    id: '1',
    problem: 'Blurry Photos',
    category: 'focus',
    symptoms: ['Subject is soft/fuzzy', 'No sharp details', 'Motion trails visible'],
    causes: [
      'Shutter speed too slow for handheld',
      'Missed focus (wrong focus point)',
      'Subject moved during exposure',
      'Camera shake'
    ],
    solutions: [
      'Use shutter speed of at least 1/focal length (e.g., 1/50s for 50mm)',
      'Use single-point AF and focus on eyes',
      'Increase ISO to allow faster shutter',
      'Use a tripod or stabilize against a wall',
      'For self-portraits: use timer + tripod + pre-focus'
    ],
    prevention: 'Always check shutter speed before shooting. Use 1/125s minimum for portraits.'
  },
  {
    id: '2',
    problem: 'Too Dark (Underexposed)',
    category: 'exposure',
    symptoms: ['Image is very dark', 'Lost shadow detail', 'Noisy when brightened'],
    causes: [
      'ISO too low',
      'Aperture too narrow (high f-number)',
      'Shutter speed too fast',
      'Insufficient lighting'
    ],
    solutions: [
      'Increase ISO (550D handles up to ISO 1600 well)',
      'Open aperture wider (lower f-number)',
      'Slow down shutter speed',
      'Add more light sources',
      'Use exposure compensation (+1 or +2)'
    ],
    prevention: 'Check histogram - data should not be bunched on the left side.'
  },
  {
    id: '3',
    problem: 'Too Bright (Overexposed)',
    category: 'exposure',
    symptoms: ['Washed out highlights', 'White areas with no detail', 'Blinking highlights warning'],
    causes: [
      'ISO too high',
      'Aperture too wide',
      'Shutter speed too slow',
      'Direct harsh lighting'
    ],
    solutions: [
      'Lower ISO to base (100-200)',
      'Use smaller aperture (higher f-number)',
      'Increase shutter speed',
      'Use diffusion on lights',
      'Move subject to shade'
    ],
    prevention: 'Enable highlight alert in playback. Expose for highlights, recover shadows in post.'
  },
  {
    id: '4',
    problem: 'Wrong White Balance (Color Cast)',
    category: 'color',
    symptoms: ['Skin looks orange or blue', 'Overall color tint', 'Whites are not white'],
    causes: [
      'Auto WB confused by mixed lighting',
      'Wrong WB preset selected',
      'Mixed light sources (window + lamp)'
    ],
    solutions: [
      'Shoot RAW to fix in post',
      'Use custom white balance with gray card',
      'Match all lights to same color temperature',
      'Use Kelvin setting manually'
    ],
    prevention: 'Set WB intentionally for each lighting situation. Gray card test shot helps.'
  },
  {
    id: '5',
    problem: 'Harsh Shadows on Face',
    category: 'lighting',
    symptoms: ['Dark shadows under nose/chin', 'One side of face very dark', 'Unflattering contrast'],
    causes: [
      'Light source too small/hard',
      'Light positioned incorrectly',
      'No fill light or reflector',
      'Direct flash'
    ],
    solutions: [
      'Use larger light source or diffusion',
      'Add reflector on shadow side',
      'Move light higher and at 45° angle',
      'Bounce flash off ceiling/wall',
      'Use window light with sheer curtain'
    ],
    prevention: 'Always use diffused light for portraits. The bigger the light source relative to subject, the softer.'
  },
  {
    id: '6',
    problem: 'Eyes Out of Focus',
    category: 'focus',
    symptoms: ['Nose/ears sharp but eyes soft', 'Focus on wrong part of face'],
    causes: [
      'Shallow depth of field + wrong focus point',
      'Camera focused on nearest point',
      'Subject moved after focus lock'
    ],
    solutions: [
      'Use single-point AF on the nearest eye',
      'Stop down aperture for more DOF (f/4-f/8)',
      'Focus and recompose carefully',
      'Use back-button focus for more control'
    ],
    prevention: 'Always focus on the eye closest to camera. Zoom in on playback to check.'
  },
  {
    id: '7',
    problem: 'Noisy/Grainy Images',
    category: 'exposure',
    symptoms: ['Colored speckles in shadows', 'Loss of detail', 'Rough texture'],
    causes: [
      'Very high ISO',
      'Underexposed and pushed in post',
      'Long exposure heat noise'
    ],
    solutions: [
      'Add more light to use lower ISO',
      'Expose properly in camera (ETTR)',
      'Use noise reduction in post (carefully)',
      'Accept some noise - it\'s not always bad'
    ],
    prevention: 'Canon 550D is clean up to ISO 800. Above 1600, expect visible noise.'
  },
  {
    id: '8',
    problem: 'Unflattering Double Chin',
    category: 'composition',
    symptoms: ['Neck looks short', 'Extra chin visible', 'Face looks round'],
    causes: [
      'Camera angle too low',
      'Subject chin tucked down',
      'Straight-on head position'
    ],
    solutions: [
      'Shoot from slightly above eye level',
      'Have subject push chin forward and down',
      'Turn face slightly to 3/4 angle',
      'Use longer focal length (85mm+)'
    ],
    prevention: 'Camera slightly above eye level is universally flattering for portraits.'
  },
  {
    id: '9',
    problem: 'Red Eye in Flash Photos',
    category: 'equipment',
    symptoms: ['Pupils appear red/orange', 'Demon eye effect'],
    causes: [
      'Flash too close to lens axis',
      'Dark room = dilated pupils',
      'Direct on-camera flash'
    ],
    solutions: [
      'Use red-eye reduction mode',
      'Bounce flash off ceiling',
      'Add ambient room light before shooting',
      'Use off-camera flash',
      'Fix in post-processing'
    ],
    prevention: 'Avoid direct on-camera flash for people photos. Bounce or diffuse.'
  },
  {
    id: '10',
    problem: 'Background Too Distracting',
    category: 'composition',
    symptoms: ['Clutter behind subject', 'Poles/objects growing from head', 'Busy background competes'],
    causes: [
      'Not checking background before shooting',
      'Too much depth of field',
      'Poor subject placement'
    ],
    solutions: [
      'Open aperture for background blur',
      'Move subject away from background',
      'Change shooting angle',
      'Use longer focal length',
      'Clean/simplify background before shoot'
    ],
    prevention: 'Check entire frame, not just subject. Scan edges and background before clicking.'
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Issues', emoji: '🔍' },
  { id: 'focus', label: 'Focus', emoji: '🎯' },
  { id: 'exposure', label: 'Exposure', emoji: '☀️' },
  { id: 'color', label: 'Color', emoji: '🎨' },
  { id: 'lighting', label: 'Lighting', emoji: '💡' },
  { id: 'composition', label: 'Composition', emoji: '📐' },
  { id: 'equipment', label: 'Equipment', emoji: '📷' },
];

export default function TroubleshootPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredItems = selectedCategory === 'all' 
    ? TROUBLESHOOT_ITEMS 
    : TROUBLESHOOT_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">🔧 Troubleshooting Guide</h1>
        <p className="text-gray-400 mb-8">Common problems and how to fix them</p>

        {/* Category Filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === cat.id 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Problems List */}
        <div className="space-y-4">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-gray-800 rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-750"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">
                    {item.category === 'focus' && '🎯'}
                    {item.category === 'exposure' && '☀️'}
                    {item.category === 'color' && '🎨'}
                    {item.category === 'lighting' && '💡'}
                    {item.category === 'composition' && '📐'}
                    {item.category === 'equipment' && '📷'}
                  </span>
                  <div>
                    <h3 className="font-semibold text-lg">{item.problem}</h3>
                    <p className="text-sm text-gray-400">{item.symptoms[0]}</p>
                  </div>
                </div>
                <span className="text-2xl text-gray-500">
                  {expandedId === item.id ? '−' : '+'}
                </span>
              </button>

              {expandedId === item.id && (
                <div className="px-4 pb-4 space-y-4">
                  {/* Symptoms */}
                  <div>
                    <h4 className="text-sm font-medium text-red-400 mb-2">🚨 Symptoms</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      {item.symptoms.map((s, i) => (
                        <li key={i}>• {s}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Causes */}
                  <div>
                    <h4 className="text-sm font-medium text-yellow-400 mb-2">❓ Common Causes</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      {item.causes.map((c, i) => (
                        <li key={i}>• {c}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div>
                    <h4 className="text-sm font-medium text-green-400 mb-2">✅ Solutions</h4>
                    <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
                      {item.solutions.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Prevention */}
                  <div className="bg-blue-900/30 border border-blue-800 rounded-lg p-3">
                    <h4 className="text-sm font-medium text-blue-400 mb-1">💡 Prevention Tip</h4>
                    <p className="text-sm text-gray-300">{item.prevention}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Reference */}
        <div className="mt-8 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">⚡ Quick Fixes Cheat Sheet</h2>
          <div className="grid gap-3 md:grid-cols-2 text-sm">
            <div className="bg-gray-700 rounded-lg p-3">
              <p className="font-medium text-red-400">Too Dark?</p>
              <p className="text-gray-400">↑ ISO, ↓ f-number, or ↓ shutter speed</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-3">
              <p className="font-medium text-yellow-400">Too Bright?</p>
              <p className="text-gray-400">↓ ISO, ↑ f-number, or ↑ shutter speed</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-3">
              <p className="font-medium text-blue-400">Blurry?</p>
              <p className="text-gray-400">↑ shutter speed, use tripod, check focus</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-3">
              <p className="font-medium text-green-400">Noisy?</p>
              <p className="text-gray-400">↓ ISO, add more light</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
