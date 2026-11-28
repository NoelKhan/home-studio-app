'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface ChecklistItem {
  id: string;
  category: string;
  item: string;
  description: string;
  checked: boolean;
}

const DEFAULT_CHECKLIST: ChecklistItem[] = [
  // Equipment
  { id: '1', category: 'Equipment', item: 'Camera Body', description: 'Canon 550D charged and ready', checked: false },
  { id: '2', category: 'Equipment', item: 'Lens', description: 'Clean and attached to camera', checked: false },
  { id: '3', category: 'Equipment', item: 'Memory Card', description: 'Formatted with enough space (8GB+ recommended)', checked: false },
  { id: '4', category: 'Equipment', item: 'Spare Battery', description: 'Fully charged backup battery', checked: false },
  { id: '5', category: 'Equipment', item: 'Tripod/Stand', description: 'Set up and stable', checked: false },
  { id: '6', category: 'Equipment', item: 'Remote/Timer', description: 'For self-portraits or long exposures', checked: false },
  
  // Lighting
  { id: '7', category: 'Lighting', item: 'Main Light', description: 'Ring light, softbox, or window position', checked: false },
  { id: '8', category: 'Lighting', item: 'Reflector', description: 'For fill light and bounce', checked: false },
  { id: '9', category: 'Lighting', item: 'Light Stands', description: 'Positioned and secure', checked: false },
  { id: '10', category: 'Lighting', item: 'Diffusion Material', description: 'Softbox, curtains, or paper for soft light', checked: false },
  
  // Background
  { id: '11', category: 'Background', item: 'Backdrop Setup', description: 'Hung or positioned properly', checked: false },
  { id: '12', category: 'Background', item: 'Wrinkle Check', description: 'Steam or iron out wrinkles', checked: false },
  { id: '13', category: 'Background', item: 'Background Distance', description: 'Enough separation from subject', checked: false },
  
  // Space
  { id: '14', category: 'Space', item: 'Clear Floor', description: 'Remove tripping hazards and clutter', checked: false },
  { id: '15', category: 'Space', item: 'Shooting Distance', description: 'Enough room between camera and subject', checked: false },
  { id: '16', category: 'Space', item: 'Props Ready', description: 'Chairs, stools, or tables in position', checked: false },
  
  // Camera Settings
  { id: '17', category: 'Settings', item: 'ISO Setting', description: 'Set for current lighting (100-800 ideal)', checked: false },
  { id: '18', category: 'Settings', item: 'Aperture', description: 'f/1.8-4 for portraits, f/8+ for products', checked: false },
  { id: '19', category: 'Settings', item: 'White Balance', description: 'Match to lighting type', checked: false },
  { id: '20', category: 'Settings', item: 'Focus Mode', description: 'Single point AF for portraits', checked: false },
  { id: '21', category: 'Settings', item: 'Image Quality', description: 'RAW or highest JPEG quality', checked: false },
  
  // Final Checks
  { id: '22', category: 'Final', item: 'Test Shot', description: 'Take and review test image', checked: false },
  { id: '23', category: 'Final', item: 'Exposure Check', description: 'Histogram looks good', checked: false },
  { id: '24', category: 'Final', item: 'Focus Check', description: 'Eyes/product are sharp', checked: false },
  { id: '25', category: 'Final', item: 'Composition', description: 'Framing looks good', checked: false },
];

const STORAGE_KEY = 'home-studio-checklist';

export default function ChecklistPage() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>(DEFAULT_CHECKLIST);
  const [showCompleted, setShowCompleted] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setChecklist(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checklist));
  }, [checklist]);

  const toggleItem = (id: string) => {
    setChecklist(prev => prev.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const resetChecklist = () => {
    setChecklist(DEFAULT_CHECKLIST);
  };

  const categories = [...new Set(checklist.map(item => item.category))];
  const completedCount = checklist.filter(item => item.checked).length;
  const totalCount = checklist.length;
  const progress = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">✅ Pre-Shoot Checklist</h1>
          <p className="text-gray-300">Make sure everything is ready before your shoot</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Progress Bar */}
        <div className="bg-slate-700 rounded-lg p-6 border border-slate-600 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white">Progress: {completedCount}/{totalCount}</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCompleted(!showCompleted)}
                className="bg-slate-600 hover:bg-slate-500 text-white px-4 py-2 rounded text-sm"
              >
                {showCompleted ? 'Hide' : 'Show'} Completed
              </button>
              <button
                onClick={resetChecklist}
                className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded text-sm"
              >
                Reset
              </button>
            </div>
          </div>
          <div className="bg-slate-800 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-gray-400 text-sm mt-2">{progress}% complete</p>
        </div>

        {/* Checklist by Category */}
        <div className="space-y-8">
          {categories.map(category => {
            const categoryItems = checklist.filter(item => item.category === category);
            const visibleItems = showCompleted ? categoryItems : categoryItems.filter(item => !item.checked);
            const categoryComplete = categoryItems.filter(item => item.checked).length;
            
            if (visibleItems.length === 0 && !showCompleted) return null;

            return (
              <div key={category} className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">{category}</h2>
                  <span className="text-gray-400 text-sm">
                    {categoryComplete}/{categoryItems.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {visibleItems.map(item => (
                    <label
                      key={item.id}
                      className={`flex items-start gap-4 p-4 rounded cursor-pointer transition ${
                        item.checked 
                          ? 'bg-green-900 bg-opacity-20 border border-green-700' 
                          : 'bg-slate-800 hover:bg-slate-750 border border-slate-600'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => toggleItem(item.id)}
                        className="mt-1 w-5 h-5 rounded"
                      />
                      <div className="flex-1">
                        <p className={`font-semibold ${item.checked ? 'text-green-400 line-through' : 'text-white'}`}>
                          {item.item}
                        </p>
                        <p className={`text-sm ${item.checked ? 'text-green-600' : 'text-gray-400'}`}>
                          {item.description}
                        </p>
                      </div>
                      {item.checked && <span className="text-green-400 text-2xl">✓</span>}
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* All Complete Message */}
        {progress === 100 && (
          <div className="mt-8 bg-green-900 bg-opacity-30 border border-green-600 rounded-lg p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-green-400 mb-2">You&apos;re Ready to Shoot!</h2>
            <p className="text-green-300">All checklist items complete. Time to create some amazing photos!</p>
          </div>
        )}
      </main>
    </div>
  );
}
