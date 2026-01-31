'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

interface ShotListTemplate {
  id: string;
  name: string;
  description: string;
  duration: string;
  shots: {
    name: string;
    description: string;
    settings: string;
    notes?: string;
  }[];
  tips: string[];
}

const SHOT_LIST_TEMPLATES: ShotListTemplate[] = [
  {
    id: 'linkedin-headshot',
    name: 'LinkedIn Headshot Session',
    description: 'Professional headshots for LinkedIn and business profiles',
    duration: '30-45 minutes',
    shots: [
      { name: 'Classic Headshot', description: 'Shoulders up, direct eye contact, slight smile', settings: 'f/4, 1/125s, ISO 400', notes: 'Most important shot - get this right first' },
      { name: 'Friendly Smile', description: 'Genuine smile showing teeth, approachable', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'Serious Professional', description: 'Confident, no smile, business-like', settings: 'f/4, 1/125s, ISO 400' },
      { name: '3/4 Turn Left', description: 'Face turned 45° to left, eyes to camera', settings: 'f/4, 1/125s, ISO 400' },
      { name: '3/4 Turn Right', description: 'Face turned 45° to right, eyes to camera', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'Environmental', description: 'Pull back to show more of setting/context', settings: 'f/5.6, 1/125s, ISO 400', notes: 'Good for website About pages' },
    ],
    tips: [
      'Wear solid colors (blue, gray, white work best)',
      'Avoid patterns and logos',
      'Check collar/hair between each setup',
      'Shoot tethered to review on larger screen'
    ]
  },
  {
    id: 'product-flat-lay',
    name: 'Product Flat Lay Session',
    description: 'Top-down product photography for e-commerce',
    duration: '1-2 hours for 5-10 products',
    shots: [
      { name: 'Hero Shot', description: 'Main product image, clean white background', settings: 'f/8, 1/125s, ISO 200', notes: 'Primary listing image' },
      { name: 'Detail Close-up', description: 'Macro of key feature or texture', settings: 'f/5.6, 1/125s, ISO 200' },
      { name: '45° Angle', description: 'Product at angle showing depth', settings: 'f/8, 1/125s, ISO 200' },
      { name: 'Scale Reference', description: 'Product with size reference (hand, coin)', settings: 'f/8, 1/125s, ISO 200' },
      { name: 'Lifestyle Context', description: 'Product in use or styled setting', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'Packaging Shot', description: 'Product with packaging if applicable', settings: 'f/8, 1/125s, ISO 200' },
      { name: 'Group/Collection', description: 'Multiple products or variants together', settings: 'f/11, 1/125s, ISO 200' },
    ],
    tips: [
      'Use tripod - consistency is key',
      'Shoot extra for color variants',
      'Clean products thoroughly before shooting',
      'Use same lighting for entire collection'
    ]
  },
  {
    id: 'self-portrait',
    name: 'Self-Portrait Session',
    description: 'Creative self-portraits for personal branding',
    duration: '1-2 hours',
    shots: [
      { name: 'Standard Portrait', description: 'Classic headshot, timer + tripod', settings: 'f/4, 1/125s, ISO 400', notes: 'Start simple to nail focus' },
      { name: 'Full Body', description: 'Standing pose showing full outfit', settings: 'f/5.6, 1/125s, ISO 400' },
      { name: 'Sitting/Working', description: 'At desk, laptop, or workspace', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'Looking Away', description: 'Contemplative, profile or 3/4 view', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'High Angle', description: 'Camera above looking down', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'Low Angle', description: 'Camera below looking up - powerful', settings: 'f/5.6, 1/125s, ISO 400' },
      { name: 'Window Light', description: 'Using natural window light only', settings: 'f/2.8, 1/60s, ISO 800' },
      { name: 'Creative/Artistic', description: 'Experimental lighting or poses', settings: 'Vary based on concept' },
    ],
    tips: [
      'Use 10-second timer or remote trigger',
      'Mark your position on floor with tape',
      'Take test shots with object at your position',
      'Use interval shooting for variety'
    ]
  },
  {
    id: 'small-product',
    name: 'Small Product (Jewelry/Crafts)',
    description: 'Detailed shots of small items like jewelry, crafts, or accessories',
    duration: '30-60 minutes per item',
    shots: [
      { name: 'Front View', description: 'Straight-on, full product visible', settings: 'f/11, 1/125s, ISO 200' },
      { name: 'Angled View', description: '45° angle showing dimension', settings: 'f/11, 1/125s, ISO 200' },
      { name: 'Detail/Texture', description: 'Extreme close-up of craftsmanship', settings: 'f/8, 1/125s, ISO 200', notes: 'May need extension tubes or macro' },
      { name: 'In Hand', description: 'Showing scale and wearability', settings: 'f/5.6, 1/125s, ISO 400' },
      { name: 'Styled Scene', description: 'With complementary props', settings: 'f/5.6, 1/125s, ISO 400' },
      { name: 'On Model', description: 'Being worn (if applicable)', settings: 'f/4, 1/125s, ISO 400' },
    ],
    tips: [
      'Use macro lens or extension tubes',
      'Small items need f/8-f/11 for full sharpness',
      'Watch for dust and fingerprints',
      'Consider focus stacking for tiny items'
    ]
  },
  {
    id: 'food-photography',
    name: 'Food Photography Session',
    description: 'Appetizing food shots for menu, social media, or blog',
    duration: '15-30 minutes per dish (food gets cold!)',
    shots: [
      { name: 'Hero Overhead', description: '90° top-down flat lay', settings: 'f/5.6, 1/125s, ISO 400' },
      { name: '45° Angle', description: 'Most common food angle', settings: 'f/4, 1/125s, ISO 400', notes: 'Shows height and depth' },
      { name: 'Straight On', description: 'Eye level with plate/dish', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'Detail Shot', description: 'Close-up of texture/ingredient', settings: 'f/2.8, 1/125s, ISO 400' },
      { name: 'In Action', description: 'Pouring sauce, cutting, steam', settings: 'f/4, 1/250s, ISO 800' },
      { name: 'Table Scene', description: 'Multiple dishes, hands, context', settings: 'f/5.6, 1/125s, ISO 400' },
    ],
    tips: [
      'Work fast - food has a short window',
      'Use natural window light when possible',
      'Have backup/double portions ready',
      'Spray water for freshness, oil for shine'
    ]
  },
  {
    id: 'portfolio-variety',
    name: 'Portfolio Builder Session',
    description: 'Variety of shots to build a diverse portfolio',
    duration: '2-3 hours',
    shots: [
      { name: 'Classic Headshot', description: 'Clean, professional, timeless', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'Environmental Portrait', description: 'Subject in context/setting', settings: 'f/5.6, 1/125s, ISO 400' },
      { name: 'High Key', description: 'Bright, clean, minimal shadows', settings: 'f/8, 1/125s, ISO 200' },
      { name: 'Low Key', description: 'Dramatic, dark, moody', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'Black & White', description: 'Shoot for B&W conversion', settings: 'f/4, 1/125s, ISO 400', notes: 'High contrast works best' },
      { name: 'Color Story', description: 'Intentional color theme/palette', settings: 'f/4, 1/125s, ISO 400' },
      { name: 'Movement/Action', description: 'Hair flip, fabric motion', settings: 'f/4, 1/500s, ISO 800' },
      { name: 'Experimental', description: 'Try something new/creative', settings: 'Vary based on concept' },
    ],
    tips: [
      'Plan outfit changes for variety',
      'Mix lighting setups throughout',
      'Include at least one risk/experimental shot',
      'Aim for portfolio diversity, not just safety'
    ]
  },
];

export default function ShotListsPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<ShotListTemplate | null>(null);
  const [checkedShots, setCheckedShots] = useState<Set<string>>(new Set());

  const toggleShot = (templateId: string, shotIndex: number) => {
    const key = `${templateId}-${shotIndex}`;
    const newChecked = new Set(checkedShots);
    if (newChecked.has(key)) {
      newChecked.delete(key);
    } else {
      newChecked.add(key);
    }
    setCheckedShots(newChecked);
  };

  const resetChecks = () => {
    setCheckedShots(new Set());
  };

  const getProgress = (template: ShotListTemplate) => {
    const checked = template.shots.filter((_, i) => checkedShots.has(`${template.id}-${i}`)).length;
    return { checked, total: template.shots.length, percent: Math.round((checked / template.shots.length) * 100) };
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">📋 Shot List Templates</h1>
        <p className="text-gray-400 mb-8">Pre-made shot lists for common photography sessions</p>

        {!selectedTemplate ? (
          // Template Selection Grid
          <div className="grid gap-4 md:grid-cols-2">
            {SHOT_LIST_TEMPLATES.map(template => {
              const progress = getProgress(template);
              return (
                <button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  className="bg-gray-800 rounded-xl p-6 text-left hover:bg-gray-750 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold">{template.name}</h3>
                    <span className="text-sm text-gray-400">{template.shots.length} shots</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-3">{template.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">⏱️ {template.duration}</span>
                    {progress.checked > 0 && (
                      <span className="text-xs text-green-400">{progress.percent}% done</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          // Selected Template View
          <div>
            <button
              onClick={() => setSelectedTemplate(null)}
              className="text-blue-400 hover:text-blue-300 mb-6 flex items-center gap-2"
            >
              ← Back to templates
            </button>

            <div className="bg-gray-800 rounded-xl p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold">{selectedTemplate.name}</h2>
                  <p className="text-gray-400">{selectedTemplate.description}</p>
                  <p className="text-sm text-gray-500 mt-1">⏱️ Estimated: {selectedTemplate.duration}</p>
                </div>
                <button
                  onClick={resetChecks}
                  className="text-sm text-gray-400 hover:text-white"
                >
                  Reset
                </button>
              </div>

              {/* Progress Bar */}
              {(() => {
                const progress = getProgress(selectedTemplate);
                return (
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-1">
                      <span>{progress.checked} of {progress.total} shots</span>
                      <span className={progress.percent === 100 ? 'text-green-400' : ''}>{progress.percent}%</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-500 transition-all duration-300"
                        style={{ width: `${progress.percent}%` }}
                      />
                    </div>
                    {progress.percent === 100 && (
                      <p className="text-green-400 text-center mt-2">🎉 Shot list complete!</p>
                    )}
                  </div>
                );
              })()}

              {/* Shots List */}
              <div className="space-y-3">
                {selectedTemplate.shots.map((shot, index) => {
                  const isChecked = checkedShots.has(`${selectedTemplate.id}-${index}`);
                  return (
                    <div 
                      key={index}
                      onClick={() => toggleShot(selectedTemplate.id, index)}
                      className={`p-4 rounded-lg cursor-pointer transition-colors ${
                        isChecked ? 'bg-green-900/30 border border-green-800' : 'bg-gray-700 hover:bg-gray-650'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`text-xl mt-0.5 ${isChecked ? 'text-green-400' : 'text-gray-500'}`}>
                          {isChecked ? '✓' : '○'}
                        </span>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h4 className={`font-medium ${isChecked ? 'line-through text-gray-500' : ''}`}>
                              {index + 1}. {shot.name}
                            </h4>
                            <span className="text-xs font-mono text-gray-400">{shot.settings}</span>
                          </div>
                          <p className="text-sm text-gray-400 mt-1">{shot.description}</p>
                          {shot.notes && (
                            <p className="text-xs text-blue-400 mt-1">💡 {shot.notes}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="font-semibold mb-3">💡 Pro Tips for this Session</h3>
              <ul className="space-y-2">
                {selectedTemplate.tips.map((tip, index) => (
                  <li key={index} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-yellow-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
