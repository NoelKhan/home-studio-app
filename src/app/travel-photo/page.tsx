'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface TravelGenre {
  id: string;
  name: string;
  icon: string;
  description: string;
  bestTime: string;
  settings: { setting: string; value: string }[];
  tips: string[];
  subjects: string[];
}

export default function TravelPhotoPage() {
  const [selectedGenre, setSelectedGenre] = useState('landscape');

  const travelGenres: TravelGenre[] = [
    {
      id: 'landscape',
      name: 'Landscapes',
      icon: '🏔️',
      description: 'Epic vistas, mountains, coastlines, and nature.',
      bestTime: 'Golden hour (sunrise/sunset), blue hour',
      settings: [
        { setting: 'Aperture', value: 'f/8 - f/11 (max sharpness)' },
        { setting: 'ISO', value: '100 (lowest)' },
        { setting: 'Focus', value: 'Manual, hyperfocal distance' },
        { setting: 'Tripod', value: 'Essential for low light' }
      ],
      tips: [
        'Use foreground interest for depth',
        'Wait for the light - patience pays off',
        'Bracket exposures for HDR options',
        'Polarizer cuts reflections and boosts color'
      ],
      subjects: ['Mountains', 'Coastlines', 'Deserts', 'Forests', 'Lakes', 'Waterfalls']
    },
    {
      id: 'street',
      name: 'Street & Culture',
      icon: '🚶',
      description: 'Local life, markets, candid moments, cultural immersion.',
      bestTime: 'Morning activity, golden hour, night markets',
      settings: [
        { setting: 'Aperture', value: 'f/4 - f/8 (zone focus)' },
        { setting: 'Shutter', value: '1/250+ (freeze motion)' },
        { setting: 'ISO', value: 'Auto (100-1600)' },
        { setting: 'Focus', value: 'Pre-focus to distance zone' }
      ],
      tips: [
        'Shoot from the hip for candids',
        'Ask permission for portraits (build rapport)',
        'Blend in - don\'t look like a tourist',
        'Learn a few local phrases'
      ],
      subjects: ['Markets', 'Street vendors', 'Local transport', 'Festivals', 'Daily rituals']
    },
    {
      id: 'architecture',
      name: 'Architecture',
      icon: '🏛️',
      description: 'Buildings, temples, monuments, urban geometry.',
      bestTime: 'Blue hour for cityscapes, midday for interiors',
      settings: [
        { setting: 'Aperture', value: 'f/8 - f/11' },
        { setting: 'ISO', value: '100-400' },
        { setting: 'Lens', value: 'Wide angle (10-24mm ideal)' },
        { setting: 'Level', value: 'Use grid overlay!' }
      ],
      tips: [
        'Keep verticals straight (fix in post if needed)',
        'Look for symmetry and leading lines',
        'Return at different times of day',
        'Include people for scale'
      ],
      subjects: ['Temples', 'Modern skylines', 'Historic buildings', 'Interiors', 'Bridges']
    },
    {
      id: 'food',
      name: 'Food & Cuisine',
      icon: '🍜',
      description: 'Local dishes, markets, cooking, food culture.',
      bestTime: 'Natural light (outdoor/window seating)',
      settings: [
        { setting: 'Aperture', value: 'f/2.8 - f/4 (shallow DOF)' },
        { setting: 'Angle', value: '45° or overhead' },
        { setting: 'WB', value: 'Slightly warm' },
        { setting: 'Focus', value: 'On the hero element' }
      ],
      tips: [
        'Shoot quickly before it gets cold/melts',
        'Natural light is most flattering',
        'Show context - hands, setting, process',
        'Capture the chaos of market food prep'
      ],
      subjects: ['Street food', 'Local markets', 'Fine dining', 'Cooking process', 'Ingredients']
    },
    {
      id: 'wildlife',
      name: 'Wildlife & Nature',
      icon: '🦜',
      description: 'Animals in their natural habitat while traveling.',
      bestTime: 'Early morning, late afternoon (animal activity)',
      settings: [
        { setting: 'Shutter', value: '1/500+ (freeze movement)' },
        { setting: 'Aperture', value: 'f/4 - f/5.6 (isolation)' },
        { setting: 'ISO', value: 'Auto (up to 3200)' },
        { setting: 'Focus', value: 'AI Servo, center point' }
      ],
      tips: [
        'Patience is essential - wait for behavior',
        'Research animal habits beforehand',
        'Respect boundaries - use long lenses',
        'Eye contact/eye in focus is critical'
      ],
      subjects: ['Safari animals', 'Birds', 'Marine life', 'Insects', 'Endemic species']
    },
    {
      id: 'aerial',
      name: 'Aerial & Drones',
      icon: '🚁',
      description: 'Birds-eye views, patterns, perspectives from above.',
      bestTime: 'Golden hour, overcast (soft shadows)',
      settings: [
        { setting: 'Aperture', value: 'f/4 - f/5.6' },
        { setting: 'ISO', value: '100-400' },
        { setting: 'Shutter', value: '1/200+ (compensate movement)' },
        { setting: 'Format', value: 'RAW + highest resolution' }
      ],
      tips: [
        'Check local drone laws before flying',
        'Fly early to avoid crowds and wind',
        'Look for patterns, lines, and shapes',
        'Don\'t just hover - explore angles'
      ],
      subjects: ['Coastlines', 'Patterns in nature', 'Urban geometry', 'Landmarks from above']
    }
  ];

  const currentGenre = travelGenres.find(g => g.id === selectedGenre) || travelGenres[0];

  const packingList = {
    essential: [
      { item: 'Camera body', notes: 'Clean sensor before trip' },
      { item: 'Versatile zoom (24-70mm or 18-135mm)', notes: 'Covers most situations' },
      { item: 'Extra batteries (3+)', notes: 'Cold drains faster' },
      { item: 'Memory cards (64GB+ each)', notes: 'Shoot RAW' },
      { item: 'Lens cleaning kit', notes: 'Dust and salt air are enemies' },
      { item: 'Weatherproof camera bag', notes: 'Protect gear, easy access' }
    ],
    optional: [
      { item: 'Wide angle (10-22mm)', notes: 'Architecture, landscapes' },
      { item: 'Telephoto (55-250mm)', notes: 'Wildlife, details' },
      { item: 'Fast prime (50mm f/1.8)', notes: 'Low light, portraits' },
      { item: 'Travel tripod', notes: 'Night shots, long exposures' },
      { item: 'Polarizing filter', notes: 'Skies and reflections' },
      { item: 'ND filter', notes: 'Waterfalls, long exposure daylight' }
    ]
  };

  const travelTips = [
    { category: 'Before', tips: ['Research destinations and shot lists', 'Check weather and golden hour times', 'Backup all cards - start empty', 'Learn basic local customs'] },
    { category: 'During', tips: ['Wake up early (best light, no crowds)', 'Return to locations at different times', 'Talk to locals for hidden spots', 'Back up photos every night'] },
    { category: 'Safety', tips: ['Use camera strap across body', 'Be aware in crowded areas', 'Don\'t flash expensive gear', 'Know local photography laws'] }
  ];

  const goldenHourPlan = [
    { time: '-60 min', action: 'Arrive at location', note: 'Scout and choose composition' },
    { time: '-30 min', action: 'Set up tripod', note: 'Test exposures, fine-tune position' },
    { time: '-15 min', action: 'Blue hour begins', note: 'Start shooting, bracket exposures' },
    { time: '0', action: 'Sunrise/Sunset', note: 'Peak color - shoot continuously' },
    { time: '+15 min', action: 'Golden hour peak', note: 'Warm directional light' },
    { time: '+45 min', action: 'Light fades', note: 'Pack up or switch to long exposure' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✈️ Travel Photography</h1>
        <p className="text-gray-400 mb-8">Document your adventures around the world</p>

        {/* Genre Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {travelGenres.map(genre => (
            <button
              key={genre.id}
              onClick={() => setSelectedGenre(genre.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedGenre === genre.id
                  ? 'bg-teal-600 ring-2 ring-teal-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{genre.icon}</div>
              <div className="text-xs font-medium">{genre.name}</div>
            </button>
          ))}
        </div>

        {/* Selected Genre Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-teal-900/50 flex items-center justify-center text-3xl">
              {currentGenre.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentGenre.name}</h2>
              <p className="text-gray-400">{currentGenre.description}</p>
            </div>
          </div>

          <div className="bg-teal-900/30 rounded-lg p-3 mb-6">
            <span className="text-teal-400 font-semibold">🌅 Best Time: </span>
            {currentGenre.bestTime}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Settings */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-3">⚙️ Camera Settings</h3>
              <div className="space-y-2">
                {currentGenre.settings.map((s, i) => (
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
                {currentGenre.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Subjects */}
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h3 className="font-semibold text-green-400 mb-3">📍 Popular Subjects</h3>
            <div className="flex flex-wrap gap-2">
              {currentGenre.subjects.map((subject, i) => (
                <span key={i} className="text-sm px-3 py-1 bg-gray-600 rounded-full">
                  {subject}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Packing List */}
        <h2 className="text-2xl font-bold mb-4">🎒 Travel Photography Packing List</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold text-green-400 mb-4">✓ Essential Gear</h3>
            <div className="space-y-3">
              {packingList.essential.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="font-medium">{item.item}</span>
                  <span className="text-gray-400">{item.notes}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold text-blue-400 mb-4">+ Optional Extras</h3>
            <div className="space-y-3">
              {packingList.optional.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="font-medium">{item.item}</span>
                  <span className="text-gray-400">{item.notes}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Golden Hour Timeline */}
        <h2 className="text-2xl font-bold mb-4">🌅 Golden Hour Game Plan</h2>
        <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 rounded-xl p-6 mb-8">
          <div className="space-y-3">
            {goldenHourPlan.map((step, i) => (
              <div key={i} className="flex items-center gap-4 text-sm">
                <span className="w-16 text-orange-400 font-mono font-bold">{step.time}</span>
                <span className="w-40 font-medium">{step.action}</span>
                <span className="text-gray-400">{step.note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Travel Tips by Phase */}
        <h2 className="text-2xl font-bold mb-4">🧳 Travel Photography Tips</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {travelTips.map((section, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-teal-400 mb-3">{section.category}</h3>
              <ul className="space-y-2 text-sm">
                {section.tips.map((tip, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="text-teal-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
