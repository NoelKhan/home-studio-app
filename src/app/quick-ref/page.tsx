'use client';

import Link from 'next/link';
import { useState } from 'react';

interface ReferenceCard {
  title: string;
  icon: string;
  category: string;
  content: {
    label: string;
    value: string;
    note?: string;
  }[];
}

const REFERENCE_CARDS: ReferenceCard[] = [
  {
    title: 'Portrait Settings',
    icon: '👤',
    category: 'Camera Settings',
    content: [
      { label: 'Aperture', value: 'f/1.8 - f/2.8', note: 'Blurry background' },
      { label: 'ISO', value: '100-400', note: 'Keep low for clean images' },
      { label: 'Shutter', value: '1/125 - 1/250', note: 'Freeze movement' },
      { label: 'Focus', value: 'Single Point AF', note: 'Focus on eyes' },
      { label: 'Mode', value: 'Aperture Priority (Av)', note: 'Control depth of field' },
    ]
  },
  {
    title: 'Product Settings',
    icon: '📦',
    category: 'Camera Settings',
    content: [
      { label: 'Aperture', value: 'f/8 - f/11', note: 'Sharp throughout' },
      { label: 'ISO', value: '100-200', note: 'Maximum quality' },
      { label: 'Shutter', value: '1/60+', note: 'Use tripod for slower' },
      { label: 'Focus', value: 'Single Point AF', note: 'Manual focus optional' },
      { label: 'Mode', value: 'Manual (M)', note: 'Full control' },
    ]
  },
  {
    title: 'Low Light Settings',
    icon: '🌙',
    category: 'Camera Settings',
    content: [
      { label: 'Aperture', value: 'f/1.8 - f/2.8', note: 'Wide open' },
      { label: 'ISO', value: '800-3200', note: '550D handles up to 1600 well' },
      { label: 'Shutter', value: '1/60 minimum', note: 'Avoid camera shake' },
      { label: 'Focus', value: 'Center Point AF', note: 'Most sensitive' },
      { label: 'Stabilization', value: 'Use tripod', note: 'Or IS lens' },
    ]
  },
  {
    title: 'Canon 550D Quick Specs',
    icon: '📷',
    category: 'Camera Info',
    content: [
      { label: 'Sensor', value: '18MP APS-C', note: '1.6x crop factor' },
      { label: 'ISO Range', value: '100-6400', note: 'Expandable to 12800' },
      { label: 'Shutter Range', value: '30" - 1/4000', note: 'Plus Bulb mode' },
      { label: 'AF Points', value: '9 points', note: 'Center is cross-type' },
      { label: 'Video', value: '1080p 30fps', note: 'Manual exposure' },
    ]
  },
  {
    title: 'White Balance Presets',
    icon: '🎨',
    category: 'Color',
    content: [
      { label: 'Daylight', value: '5200K', note: '☀️ Sunny outdoor' },
      { label: 'Cloudy', value: '6000K', note: '☁️ Overcast warmth' },
      { label: 'Tungsten', value: '3200K', note: '💡 Indoor bulbs' },
      { label: 'Fluorescent', value: '4000K', note: '🔦 Office lights' },
      { label: 'Flash', value: '6000K', note: '⚡ Speedlight' },
    ]
  },
  {
    title: 'Exposure Triangle',
    icon: '📐',
    category: 'Fundamentals',
    content: [
      { label: 'Aperture ↑', value: 'More light, less DOF', note: 'f/1.8 = shallow' },
      { label: 'Aperture ↓', value: 'Less light, more DOF', note: 'f/11 = sharp' },
      { label: 'Shutter ↑', value: 'Freeze motion', note: '1/500+ for action' },
      { label: 'Shutter ↓', value: 'Motion blur', note: '1/30 for creative' },
      { label: 'ISO ↑', value: 'Brighter, more noise', note: 'Last resort' },
    ]
  },
  {
    title: 'Focal Length Guide',
    icon: '🔭',
    category: 'Lenses',
    content: [
      { label: '24mm', value: 'Environmental', note: 'Wide, context shots' },
      { label: '35mm', value: 'Street/Lifestyle', note: 'Natural perspective' },
      { label: '50mm', value: 'Portrait/General', note: 'Classic look' },
      { label: '85mm', value: 'Portrait', note: 'Flattering compression' },
      { label: '100mm+', value: 'Headshots', note: 'Maximum compression' },
    ]
  },
  {
    title: 'Lighting Ratios',
    icon: '💡',
    category: 'Lighting',
    content: [
      { label: '1:1', value: 'Flat lighting', note: 'Even, no shadows' },
      { label: '2:1', value: 'Subtle contrast', note: 'Natural look' },
      { label: '3:1', value: 'Classic portrait', note: 'Dimensional' },
      { label: '4:1', value: 'Dramatic', note: 'Strong shadows' },
      { label: '8:1+', value: 'High contrast', note: 'Moody, artistic' },
    ]
  },
  {
    title: 'Common Mistakes',
    icon: '⚠️',
    category: 'Tips',
    content: [
      { label: 'ISO too high', value: 'Fix: Add light first', note: 'Reflector, window' },
      { label: 'Blurry eyes', value: 'Fix: Focus on eyes', note: 'Single point AF' },
      { label: 'Harsh shadows', value: 'Fix: Diffuse light', note: 'Softbox, curtain' },
      { label: 'Wrong WB', value: 'Fix: Shoot RAW', note: 'Adjust in post' },
      { label: 'Cluttered BG', value: 'Fix: Wide aperture', note: 'Or move subject' },
    ]
  },
  {
    title: 'Quick Composition',
    icon: '🖼️',
    category: 'Composition',
    content: [
      { label: 'Rule of Thirds', value: 'Eyes on top third', note: 'Most important' },
      { label: 'Leading Lines', value: 'Guide to subject', note: 'Arms, furniture' },
      { label: 'Negative Space', value: 'Breathing room', note: 'Don\'t overcrop' },
      { label: 'Eye Level', value: 'Camera at eyes', note: 'Or slightly above' },
      { label: 'Fill Frame', value: '70-80% subject', note: 'For headshots' },
    ]
  },
];

export default function QuickRefPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const categories = [...new Set(REFERENCE_CARDS.map(card => card.category))];
  const filteredCards = selectedCategory 
    ? REFERENCE_CARDS.filter(card => card.category === selectedCategory)
    : REFERENCE_CARDS;

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700 print:hidden">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">📋 Quick Reference Cards</h1>
          <p className="text-gray-300">Printable cheat sheets for camera settings and techniques</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Controls */}
        <div className="flex flex-wrap gap-4 mb-8 print:hidden">
          <button
            onClick={handlePrint}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold"
          >
            🖨️ Print All Cards
          </button>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded font-semibold transition ${
                selectedCategory === null
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              All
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
        </div>

        {/* Reference Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:grid-cols-2 print:gap-4">
          {filteredCards.map((card, idx) => (
            <div 
              key={idx} 
              className="bg-slate-700 rounded-lg border border-slate-600 overflow-hidden print:break-inside-avoid print:bg-white print:border-gray-300"
            >
              {/* Card Header */}
              <div className="bg-slate-800 px-4 py-3 border-b border-slate-600 print:bg-gray-100 print:border-gray-300">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{card.icon}</span>
                  <div>
                    <h2 className="text-white font-bold print:text-black">{card.title}</h2>
                    <p className="text-gray-400 text-xs print:text-gray-600">{card.category}</p>
                  </div>
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-4">
                <table className="w-full text-sm">
                  <tbody>
                    {card.content.map((row, i) => (
                      <tr key={i} className="border-b border-slate-600 last:border-0 print:border-gray-200">
                        <td className="py-2 text-gray-400 print:text-gray-600 font-medium w-1/3">
                          {row.label}
                        </td>
                        <td className="py-2 text-white print:text-black font-semibold">
                          {row.value}
                          {row.note && (
                            <span className="block text-gray-400 print:text-gray-500 text-xs font-normal">
                              {row.note}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Print Instructions */}
        <div className="mt-12 bg-slate-700 rounded-lg p-6 border border-slate-600 print:hidden">
          <h2 className="text-xl font-bold text-white mb-4">🖨️ Printing Tips</h2>
          <ul className="space-y-2 text-gray-300">
            <li>• Print on cardstock for durability</li>
            <li>• Laminate for protection during shoots</li>
            <li>• Keep in camera bag for quick reference</li>
            <li>• Use landscape orientation for best fit</li>
            <li>• Consider printing at 90% scale for better margins</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
