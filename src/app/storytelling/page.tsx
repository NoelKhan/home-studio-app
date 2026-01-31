'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StorytellingPage() {
  const storyElements = [
    { element: 'Subject', question: 'Who or what is this about?', tip: 'Clear protagonist or focus' },
    { element: 'Context', question: 'Where and when is this happening?', tip: 'Environment tells backstory' },
    { element: 'Emotion', question: 'What feeling does this evoke?', tip: 'Expression, body language, mood' },
    { element: 'Tension', question: 'What\'s at stake or happening?', tip: 'Action, anticipation, conflict' },
    { element: 'Detail', question: 'What small elements add meaning?', tip: 'Props, clothing, background items' }
  ];

  const techniques = [
    { technique: 'The Decisive Moment', desc: 'Capture the peak of action or emotion', example: 'Child mid-jump, tear rolling down cheek' },
    { technique: 'Juxtaposition', desc: 'Contrast two elements to create meaning', example: 'Old vs new, rich vs poor, big vs small' },
    { technique: 'Sequence/Series', desc: 'Multiple images tell evolving story', example: 'Before/during/after, day in the life' },
    { technique: 'Environmental Portrait', desc: 'Subject in meaningful surroundings', example: 'Craftsman in workshop, chef in kitchen' },
    { technique: 'Layers', desc: 'Foreground, middle, background all contribute', example: 'Street scene with multiple activities' },
    { technique: 'Negative Space as Mood', desc: 'Empty space creates feeling', example: 'Lone figure in vast landscape = isolation' }
  ];

  const compositionForStory = [
    { rule: 'Leading Lines to Subject', effect: 'Guides viewer to the story\'s focus' },
    { rule: 'Frame Within Frame', effect: 'Creates depth, voyeuristic feel' },
    { rule: 'Rule of Thirds', effect: 'Space for subject to "move into" or "look toward"' },
    { rule: 'Tight Crop', effect: 'Intimacy, intensity, focus on detail' },
    { rule: 'Wide Shot', effect: 'Context, environment, scale of subject in world' }
  ];

  const genres = [
    { genre: 'Documentary', approach: 'Observe without interfering, capture truth' },
    { genre: 'Street Photography', approach: 'Find stories in everyday moments' },
    { genre: 'Portrait', approach: 'Reveal personality through expression and environment' },
    { genre: 'Photojournalism', approach: 'Report events with visual narrative' },
    { genre: 'Conceptual', approach: 'Construct scenes to convey ideas' },
    { genre: 'Wedding/Event', approach: 'Capture the day\'s emotional arc' }
  ];

  const practicalTips = [
    'Watch before you shoot - understand the scene',
    'Anticipate moments - position yourself ahead of action',
    'Capture reactions, not just actions',
    'Include context - don\'t crop too tight too soon',
    'Look for relationships between people/elements',
    'Ask: "What story does this single image tell?"',
    'Shoot sequences - beginning, middle, end',
    'Details matter - hands, objects, expressions'
  ];

  const photoEssaySteps = [
    { step: 1, title: 'Define Your Story', desc: 'What message or narrative do you want to convey?' },
    { step: 2, title: 'Plan Key Shots', desc: 'Establishing, detail, action, emotion, closing' },
    { step: 3, title: 'Capture Variety', desc: 'Wide, medium, close-up of each moment' },
    { step: 4, title: 'Edit Ruthlessly', desc: 'Select only images that advance the story' },
    { step: 5, title: 'Sequence Carefully', desc: 'Order creates rhythm and narrative flow' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📖 Visual Storytelling</h1>
        <p className="text-gray-400 mb-8">Make your photos say more</p>

        {/* Story Elements */}
        <h2 className="text-2xl font-bold mb-4">🎭 Story Elements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {storyElements.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-2">{item.element}</h3>
              <p className="text-sm text-blue-400 mb-1">Ask: {item.question}</p>
              <p className="text-sm text-gray-400">💡 {item.tip}</p>
            </div>
          ))}
        </div>

        {/* Techniques */}
        <h2 className="text-2xl font-bold mb-4">📸 Storytelling Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {techniques.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400 mb-1">{item.technique}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-green-400">Ex: {item.example}</p>
            </div>
          ))}
        </div>

        {/* Composition */}
        <h2 className="text-2xl font-bold mb-4">📐 Composition for Story</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {compositionForStory.map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold text-blue-400 w-48">{item.rule}</div>
              <div className="text-gray-400 text-sm flex-1">{item.effect}</div>
            </div>
          ))}
        </div>

        {/* Genres */}
        <h2 className="text-2xl font-bold mb-4">🎬 Story Genres</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {genres.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400 mb-1">{item.genre}</h3>
              <p className="text-sm text-gray-400">{item.approach}</p>
            </div>
          ))}
        </div>

        {/* Photo Essay Steps */}
        <h2 className="text-2xl font-bold mb-4">📚 Creating a Photo Essay</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {photoEssaySteps.map((item) => (
            <div key={item.step} className="bg-gray-800 rounded-xl p-4 text-center">
              <div className="w-8 h-8 rounded-full bg-orange-600 mx-auto flex items-center justify-center font-bold mb-2">{item.step}</div>
              <h3 className="font-semibold text-sm">{item.title}</h3>
              <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-r from-purple-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Practical Tips</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {practicalTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-purple-400">✦</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}