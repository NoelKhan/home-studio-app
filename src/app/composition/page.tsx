'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

type GridType = 'thirds' | 'golden' | 'diagonal' | 'triangle' | 'spiral' | 'center';

interface CompositionRule {
  id: GridType;
  name: string;
  description: string;
  when: string;
  tips: string[];
}

const COMPOSITION_RULES: CompositionRule[] = [
  {
    id: 'thirds',
    name: 'Rule of Thirds',
    description: 'Divide frame into 9 equal parts. Place subjects on lines or intersections.',
    when: 'Most situations - portraits, landscapes, products',
    tips: [
      'Place eyes on top third line for portraits',
      'Put horizon on top or bottom third, not center',
      'Use intersections for key focal points',
      'Leave space in direction subject is looking/moving'
    ]
  },
  {
    id: 'golden',
    name: 'Golden Ratio (Phi Grid)',
    description: 'Similar to thirds but with ratio of 1:1.618. More natural and pleasing.',
    when: 'Fine art, editorial, when thirds feels too rigid',
    tips: [
      'Center lines are closer together than thirds',
      'Creates more dynamic, natural feel',
      'Used in classical art for centuries',
      'Great for environmental portraits'
    ]
  },
  {
    id: 'diagonal',
    name: 'Diagonal Lines',
    description: 'Use diagonal elements to create dynamic energy and lead the eye.',
    when: 'Action shots, dynamic poses, architecture',
    tips: [
      'Diagonals suggest movement and energy',
      'Use leading lines toward subject',
      'Tilt horizon for dramatic effect',
      'Stairs, roads, arms can create diagonals'
    ]
  },
  {
    id: 'triangle',
    name: 'Golden Triangle',
    description: 'Divide frame with diagonal and perpendicular lines from corners.',
    when: 'Scenes with strong diagonal elements',
    tips: [
      'Draw diagonal from corner to corner',
      'Drop perpendiculars from other corners',
      'Place subjects at intersection points',
      'Works well with tilted subjects'
    ]
  },
  {
    id: 'spiral',
    name: 'Golden Spiral (Fibonacci)',
    description: 'Spiral based on golden ratio. Eye follows curve to focal point.',
    when: 'Nature, macro, flowing compositions',
    tips: [
      'Place main subject at spiral center',
      'Use curves to lead eye through frame',
      'Found naturally in shells, flowers',
      'Can be flipped/rotated to fit scene'
    ]
  },
  {
    id: 'center',
    name: 'Center Composition',
    description: 'Place subject dead center for symmetry and impact.',
    when: 'Symmetrical subjects, headshots, powerful statements',
    tips: [
      'Best with symmetrical backgrounds',
      'Creates confrontational, powerful feel',
      'Works great for beauty/headshot portraits',
      'Use with intention, not laziness'
    ]
  }
];

export default function CompositionPage() {
  const [selectedGrid, setSelectedGrid] = useState<GridType>('thirds');
  const [aspectRatio, setAspectRatio] = useState('3:2');

  const renderGrid = () => {
    switch (selectedGrid) {
      case 'thirds':
        return (
          <>
            <div className="absolute top-1/3 left-0 right-0 h-px bg-white/60" />
            <div className="absolute top-2/3 left-0 right-0 h-px bg-white/60" />
            <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/60" />
            <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/60" />
            {/* Intersection points */}
            <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-1/3 left-2/3 w-3 h-3 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-2/3 left-1/3 w-3 h-3 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-2/3 left-2/3 w-3 h-3 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
          </>
        );
      case 'golden':
        return (
          <>
            <div className="absolute top-[38.2%] left-0 right-0 h-px bg-yellow-400/60" />
            <div className="absolute top-[61.8%] left-0 right-0 h-px bg-yellow-400/60" />
            <div className="absolute left-[38.2%] top-0 bottom-0 w-px bg-yellow-400/60" />
            <div className="absolute left-[61.8%] top-0 bottom-0 w-px bg-yellow-400/60" />
            <div className="absolute top-[38.2%] left-[38.2%] w-3 h-3 bg-yellow-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-[38.2%] left-[61.8%] w-3 h-3 bg-yellow-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-[61.8%] left-[38.2%] w-3 h-3 bg-yellow-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-[61.8%] left-[61.8%] w-3 h-3 bg-yellow-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
          </>
        );
      case 'diagonal':
        return (
          <>
            <div className="absolute top-0 left-0 w-full h-full">
              <svg className="w-full h-full">
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="rgba(59, 130, 246, 0.6)" strokeWidth="2" />
                <line x1="100%" y1="0" x2="0" y2="100%" stroke="rgba(59, 130, 246, 0.6)" strokeWidth="2" />
              </svg>
            </div>
          </>
        );
      case 'triangle':
        return (
          <svg className="absolute inset-0 w-full h-full">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="rgba(168, 85, 247, 0.6)" strokeWidth="2" />
            <line x1="100%" y1="0" x2="38.2%" y2="61.8%" stroke="rgba(168, 85, 247, 0.6)" strokeWidth="2" />
            <line x1="0" y1="100%" x2="61.8%" y2="38.2%" stroke="rgba(168, 85, 247, 0.6)" strokeWidth="2" />
            <circle cx="38.2%" cy="61.8%" r="6" fill="rgb(168, 85, 247)" />
            <circle cx="61.8%" cy="38.2%" r="6" fill="rgb(168, 85, 247)" />
          </svg>
        );
      case 'spiral':
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M100,0 L100,61.8 L38.2,61.8 L38.2,23.6 L61.8,23.6 L61.8,47.2 L47.2,47.2 L47.2,33.0 L56,33.0 L56,42 L50,42"
              fill="none"
              stroke="rgba(34, 197, 94, 0.6)"
              strokeWidth="0.5"
            />
            <circle cx="50" cy="42" r="2" fill="rgb(34, 197, 94)" />
          </svg>
        );
      case 'center':
        return (
          <>
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/40" />
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/40" />
            <div className="absolute top-1/2 left-1/2 w-16 h-16 border-2 border-white/60 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          </>
        );
    }
  };

  const selectedRule = COMPOSITION_RULES.find(r => r.id === selectedGrid)!;

  const getAspectClass = () => {
    switch (aspectRatio) {
      case '3:2': return 'aspect-[3/2]';
      case '4:3': return 'aspect-[4/3]';
      case '16:9': return 'aspect-video';
      case '1:1': return 'aspect-square';
      case '4:5': return 'aspect-[4/5]';
      default: return 'aspect-[3/2]';
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">📐 Composition Guides</h1>
        <p className="text-gray-400 mb-8">Visual guides for framing better photos</p>

        {/* Grid Selection */}
        <div className="flex flex-wrap gap-2 mb-6">
          {COMPOSITION_RULES.map(rule => (
            <button
              key={rule.id}
              onClick={() => setSelectedGrid(rule.id)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedGrid === rule.id 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {rule.name}
            </button>
          ))}
        </div>

        {/* Aspect Ratio */}
        <div className="flex gap-2 mb-6">
          <span className="text-gray-400 text-sm py-1">Aspect:</span>
          {['3:2', '4:3', '16:9', '1:1', '4:5'].map(ratio => (
            <button
              key={ratio}
              onClick={() => setAspectRatio(ratio)}
              className={`px-3 py-1 rounded text-sm ${
                aspectRatio === ratio ? 'bg-gray-600' : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>

        {/* Grid Preview */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <div className={`relative ${getAspectClass()} bg-gray-700 rounded-lg overflow-hidden max-w-2xl mx-auto`}>
            {/* Placeholder image pattern */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900" />
            </div>
            {/* Grid overlay */}
            {renderGrid()}
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">
            {aspectRatio === '3:2' && 'Standard DSLR ratio'}
            {aspectRatio === '4:3' && 'Classic photo / micro 4/3'}
            {aspectRatio === '16:9' && 'Cinematic / video'}
            {aspectRatio === '1:1' && 'Instagram square'}
            {aspectRatio === '4:5' && 'Instagram portrait'}
          </p>
        </div>

        {/* Selected Rule Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-bold mb-2">{selectedRule.name}</h2>
          <p className="text-gray-300 mb-4">{selectedRule.description}</p>
          
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-blue-400 mb-2">📸 When to Use</h3>
              <p className="text-gray-400 text-sm">{selectedRule.when}</p>
            </div>
            <div>
              <h3 className="font-semibold text-green-400 mb-2">💡 Tips</h3>
              <ul className="text-gray-400 text-sm space-y-1">
                {selectedRule.tips.map((tip, i) => (
                  <li key={i}>• {tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Additional Composition Tips */}
        <div className="grid gap-4 md:grid-cols-2 mb-6">
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">🎯 Leading Lines</h3>
            <p className="text-gray-400 text-sm mb-2">Use natural lines to guide viewer&apos;s eye to subject:</p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• Roads, paths, fences</li>
              <li>• Architecture, doorways</li>
              <li>• Arms, body posture</li>
              <li>• Light beams, shadows</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">🖼️ Framing</h3>
            <p className="text-gray-400 text-sm mb-2">Use elements to frame your subject:</p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• Windows, doorways, arches</li>
              <li>• Tree branches, foliage</li>
              <li>• Hands, arms around face</li>
              <li>• Foreground objects</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">⬜ Negative Space</h3>
            <p className="text-gray-400 text-sm mb-2">Empty space creates breathing room:</p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• Minimalist, clean feel</li>
              <li>• Emphasizes subject</li>
              <li>• Leave space where subject looks</li>
              <li>• Great for text overlay</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">📏 Balance</h3>
            <p className="text-gray-400 text-sm mb-2">Create visual equilibrium:</p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• Symmetrical: formal, stable</li>
              <li>• Asymmetrical: dynamic, interesting</li>
              <li>• Balance large with small elements</li>
              <li>• Color can balance composition</li>
            </ul>
          </div>
        </div>

        {/* Camera Grid Setting */}
        <div className="bg-blue-900/30 border border-blue-800 rounded-xl p-6">
          <h3 className="font-semibold mb-2">📷 Enable Grid on Canon 550D</h3>
          <p className="text-gray-400 text-sm mb-3">
            Display grid lines in Live View to help compose shots:
          </p>
          <ol className="text-gray-300 text-sm space-y-1">
            <li>1. Press <kbd className="bg-gray-700 px-2 py-0.5 rounded">MENU</kbd></li>
            <li>2. Go to Camera Settings (📷 tab)</li>
            <li>3. Select &quot;Grid display&quot;</li>
            <li>4. Choose Grid 1 (thirds) or Grid 2 (diagonal)</li>
            <li>5. Grid appears in Live View mode only</li>
          </ol>
        </div>
      </div>
    </main>
  );
}
