'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface Shortcut {
  category: string;
  items: {
    keys: string;
    action: string;
    note?: string;
  }[];
}

export default function ShortcutsPage() {
  const [activeCategory, setActiveCategory] = useState('lightroom');
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-shortcut-favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-shortcut-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const lightroom: Shortcut[] = [
    {
      category: 'Navigation',
      items: [
        { keys: 'G', action: 'Grid view (Library)', note: 'See all photos' },
        { keys: 'E', action: 'Loupe view (Single photo)' },
        { keys: 'D', action: 'Develop module' },
        { keys: 'Tab', action: 'Hide side panels' },
        { keys: 'Shift + Tab', action: 'Hide all panels' },
        { keys: 'L', action: 'Lights dim mode (cycle)' },
        { keys: 'F', action: 'Full screen mode' },
      ]
    },
    {
      category: 'Rating & Culling',
      items: [
        { keys: '1-5', action: 'Set star rating' },
        { keys: '6-9', action: 'Set color label' },
        { keys: 'P', action: 'Flag as pick' },
        { keys: 'X', action: 'Flag as reject' },
        { keys: 'U', action: 'Unflag' },
        { keys: 'Ctrl/Cmd + Backspace', action: 'Delete rejected photos' },
        { keys: 'Caps Lock', action: 'Auto-advance after rating' },
      ]
    },
    {
      category: 'Develop Tools',
      items: [
        { keys: 'R', action: 'Crop overlay' },
        { keys: 'K', action: 'Adjustment brush' },
        { keys: 'M', action: 'Graduated filter' },
        { keys: 'Shift + M', action: 'Radial filter' },
        { keys: 'Q', action: 'Spot removal' },
        { keys: 'A', action: 'Constrain crop aspect ratio' },
        { keys: 'O', action: 'Cycle mask overlay' },
      ]
    },
    {
      category: 'Adjustments',
      items: [
        { keys: '\\', action: 'Before/After toggle' },
        { keys: 'Y', action: 'Before/After side by side' },
        { keys: 'J', action: 'Show highlight/shadow clipping' },
        { keys: 'Ctrl/Cmd + U', action: 'Auto tone' },
        { keys: 'Ctrl/Cmd + Shift + U', action: 'Auto white balance' },
        { keys: 'V', action: 'Convert to B&W' },
        { keys: '. / ,', action: 'Increase/decrease slider' },
      ]
    },
    {
      category: 'Sync & Copy',
      items: [
        { keys: 'Ctrl/Cmd + Shift + C', action: 'Copy develop settings' },
        { keys: 'Ctrl/Cmd + Shift + V', action: 'Paste settings' },
        { keys: 'Ctrl/Cmd + \'', action: 'Sync settings' },
        { keys: 'Ctrl/Cmd + Alt + V', action: 'Paste from previous' },
        { keys: 'Ctrl/Cmd + Shift + S', action: 'Sync settings dialog' },
      ]
    },
    {
      category: 'Export & Output',
      items: [
        { keys: 'Ctrl/Cmd + Shift + E', action: 'Export' },
        { keys: 'Ctrl/Cmd + P', action: 'Print' },
        { keys: 'Ctrl/Cmd + J', action: 'Slideshow' },
        { keys: 'Ctrl/Cmd + Alt + Shift + E', action: 'Export with previous' },
      ]
    }
  ];

  const photoshop: Shortcut[] = [
    {
      category: 'Tools',
      items: [
        { keys: 'V', action: 'Move tool' },
        { keys: 'M', action: 'Marquee selection' },
        { keys: 'L', action: 'Lasso tool' },
        { keys: 'W', action: 'Quick selection / Magic wand' },
        { keys: 'C', action: 'Crop tool' },
        { keys: 'I', action: 'Eyedropper' },
        { keys: 'J', action: 'Spot healing / Healing brush' },
        { keys: 'B', action: 'Brush' },
        { keys: 'S', action: 'Clone stamp' },
        { keys: 'E', action: 'Eraser' },
        { keys: 'G', action: 'Gradient / Paint bucket' },
        { keys: 'O', action: 'Dodge / Burn / Sponge' },
        { keys: 'P', action: 'Pen tool' },
        { keys: 'T', action: 'Type tool' },
        { keys: 'Z', action: 'Zoom tool' },
      ]
    },
    {
      category: 'Brush & Size',
      items: [
        { keys: '[ / ]', action: 'Decrease / Increase brush size' },
        { keys: '{ / }', action: 'Decrease / Increase hardness' },
        { keys: '0-9', action: 'Set brush opacity (10-100%)' },
        { keys: 'Shift + 0-9', action: 'Set brush flow' },
        { keys: 'Alt + Right Click + Drag', action: 'Resize brush visually' },
      ]
    },
    {
      category: 'Layers',
      items: [
        { keys: 'Ctrl/Cmd + J', action: 'Duplicate layer' },
        { keys: 'Ctrl/Cmd + Shift + N', action: 'New layer' },
        { keys: 'Ctrl/Cmd + E', action: 'Merge down' },
        { keys: 'Ctrl/Cmd + Shift + E', action: 'Merge visible' },
        { keys: 'Ctrl/Cmd + G', action: 'Group layers' },
        { keys: 'Ctrl/Cmd + [/]', action: 'Move layer down/up' },
        { keys: 'Ctrl/Cmd + Shift + [/]', action: 'Move to bottom/top' },
      ]
    },
    {
      category: 'Selection',
      items: [
        { keys: 'Ctrl/Cmd + A', action: 'Select all' },
        { keys: 'Ctrl/Cmd + D', action: 'Deselect' },
        { keys: 'Ctrl/Cmd + Shift + I', action: 'Inverse selection' },
        { keys: 'Ctrl/Cmd + Click layer', action: 'Select layer contents' },
        { keys: 'Q', action: 'Quick mask mode' },
        { keys: 'Shift + drag', action: 'Add to selection' },
        { keys: 'Alt + drag', action: 'Subtract from selection' },
      ]
    },
    {
      category: 'Adjustments',
      items: [
        { keys: 'Ctrl/Cmd + L', action: 'Levels' },
        { keys: 'Ctrl/Cmd + M', action: 'Curves' },
        { keys: 'Ctrl/Cmd + U', action: 'Hue/Saturation' },
        { keys: 'Ctrl/Cmd + B', action: 'Color balance' },
        { keys: 'Ctrl/Cmd + Shift + U', action: 'Desaturate' },
        { keys: 'Ctrl/Cmd + I', action: 'Invert' },
      ]
    },
    {
      category: 'Transform',
      items: [
        { keys: 'Ctrl/Cmd + T', action: 'Free transform' },
        { keys: 'Hold Shift', action: 'Constrain proportions' },
        { keys: 'Hold Alt', action: 'Transform from center' },
        { keys: 'Ctrl/Cmd + Shift + T', action: 'Repeat transform' },
        { keys: 'Right-click during transform', action: 'Transform options' },
      ]
    }
  ];

  const captureOne: Shortcut[] = [
    {
      category: 'Navigation',
      items: [
        { keys: 'B', action: 'Browser' },
        { keys: 'V', action: 'Viewer' },
        { keys: 'G', action: 'Toggle grid' },
        { keys: 'F', action: 'Full screen' },
        { keys: 'Space', action: 'Fit to screen' },
      ]
    },
    {
      category: 'Rating',
      items: [
        { keys: '0-5', action: 'Star rating' },
        { keys: '+/-', action: 'Increase/decrease rating' },
        { keys: 'Ctrl/Cmd + 1-7', action: 'Color tags' },
      ]
    },
    {
      category: 'Tools',
      items: [
        { keys: 'C', action: 'Crop tool' },
        { keys: 'P', action: 'Pan tool' },
        { keys: 'K', action: 'Keystone tool' },
        { keys: 'W', action: 'White balance picker' },
        { keys: 'D', action: 'Local adjustments' },
      ]
    },
    {
      category: 'Adjustments',
      items: [
        { keys: 'Y', action: 'Reset all adjustments' },
        { keys: 'Ctrl/Cmd + Shift + C', action: 'Copy adjustments' },
        { keys: 'Ctrl/Cmd + Shift + V', action: 'Apply adjustments' },
        { keys: 'Ctrl/Cmd + R', action: 'Auto adjust' },
      ]
    }
  ];

  const canon550d: Shortcut[] = [
    {
      category: 'Shooting Mode',
      items: [
        { keys: 'Mode Dial → M', action: 'Manual mode' },
        { keys: 'Mode Dial → Av', action: 'Aperture priority' },
        { keys: 'Mode Dial → Tv', action: 'Shutter priority' },
        { keys: 'Mode Dial → P', action: 'Program auto' },
      ]
    },
    {
      category: 'Quick Controls',
      items: [
        { keys: 'Q button', action: 'Quick control screen' },
        { keys: 'INFO button', action: 'Cycle display info' },
        { keys: 'Disp button (Live View)', action: 'Grid overlay' },
        { keys: 'ISO button', action: 'ISO selection' },
        { keys: 'AF button', action: 'AF point selection' },
      ]
    },
    {
      category: 'Focus',
      items: [
        { keys: 'AF-ON / * button', action: 'Back button focus', note: 'Set in custom functions' },
        { keys: 'AF point button + dial', action: 'Select AF point' },
        { keys: 'Magnify in Live View', action: 'Manual focus assist' },
      ]
    },
    {
      category: 'Exposure',
      items: [
        { keys: '* button', action: 'AE Lock' },
        { keys: 'Av +/- button + dial', action: 'Exposure compensation' },
        { keys: 'Main dial (M mode)', action: 'Shutter speed' },
        { keys: 'Av button + dial', action: 'Aperture (M mode)' },
      ]
    },
    {
      category: 'Playback',
      items: [
        { keys: 'Playback button', action: 'View images' },
        { keys: 'Magnify +', action: 'Zoom in' },
        { keys: 'Magnify + Main dial', action: 'Jump 10 images' },
        { keys: 'INFO', action: 'Show histogram/info' },
        { keys: 'Trash button', action: 'Delete image' },
      ]
    }
  ];

  const categories = [
    { id: 'lightroom', name: 'Lightroom', icon: 'Lr', data: lightroom },
    { id: 'photoshop', name: 'Photoshop', icon: 'Ps', data: photoshop },
    { id: 'captureone', name: 'Capture One', icon: 'C1', data: captureOne },
    { id: 'canon550d', name: 'Canon 550D', icon: '📷', data: canon550d },
  ];

  const currentData = categories.find(c => c.id === activeCategory)?.data || [];

  const toggleFavorite = (key: string) => {
    setFavorites(prev => 
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  const filteredData = currentData.map(cat => ({
    ...cat,
    items: cat.items.filter(item => 
      item.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.keys.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Keyboard Shortcuts</h1>
        <p className="text-gray-400 mb-8">Quick reference for editing software and camera controls</p>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                activeCategory === cat.id
                  ? 'bg-yellow-600'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <span className={cat.id === 'canon550d' ? '' : 'font-bold text-blue-400'}>
                {cat.icon}
              </span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search shortcuts..."
            className="w-full md:w-96 bg-gray-800 rounded-lg px-4 py-2"
          />
        </div>

        {/* Favorites */}
        {favorites.length > 0 && (
          <div className="bg-yellow-900/30 rounded-lg p-4 mb-6">
            <h2 className="font-bold mb-3">⭐ Your Favorites</h2>
            <div className="flex flex-wrap gap-3">
              {favorites.map(fav => {
                const [catId, keys] = fav.split('::');
                const cat = categories.find(c => c.id === catId);
                const item = cat?.data.flatMap(d => d.items).find(i => i.keys === keys);
                if (!item) return null;
                return (
                  <div key={fav} className="bg-gray-800 rounded px-3 py-2 flex items-center gap-2">
                    <kbd className="bg-gray-700 px-2 py-1 rounded text-yellow-400 text-sm font-mono">
                      {item.keys}
                    </kbd>
                    <span className="text-sm">{item.action}</span>
                    <button
                      onClick={() => toggleFavorite(fav)}
                      className="text-yellow-400 ml-2"
                    >
                      ★
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Shortcuts Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredData.map(category => (
            <div key={category.category} className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4 text-yellow-400">{category.category}</h2>
              <div className="space-y-2">
                {category.items.map((item, i) => {
                  const favKey = `${activeCategory}::${item.keys}`;
                  return (
                    <div 
                      key={i}
                      className="flex items-center justify-between py-2 border-b border-gray-700 last:border-0"
                    >
                      <div className="flex-1">
                        <span className="text-gray-300">{item.action}</span>
                        {item.note && (
                          <span className="text-gray-500 text-xs ml-2">({item.note})</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <kbd className="bg-gray-700 px-3 py-1 rounded font-mono text-yellow-400 whitespace-nowrap">
                          {item.keys}
                        </kbd>
                        <button
                          onClick={() => toggleFavorite(favKey)}
                          className={`text-lg ${favorites.includes(favKey) ? 'text-yellow-400' : 'text-gray-600 hover:text-yellow-400'}`}
                        >
                          {favorites.includes(favKey) ? '★' : '☆'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="mt-8 bg-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-bold mb-4">💡 Efficiency Tips</h2>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-gray-700 rounded p-4">
              <h3 className="font-semibold mb-2">Learn 5 at a Time</h3>
              <p className="text-gray-400">Master 5 shortcuts before adding more. Star your favorites above!</p>
            </div>
            <div className="bg-gray-700 rounded p-4">
              <h3 className="font-semibold mb-2">Practice Daily</h3>
              <p className="text-gray-400">Use shortcuts even when you know the menu location. Muscle memory builds over time.</p>
            </div>
            <div className="bg-gray-700 rounded p-4">
              <h3 className="font-semibold mb-2">Customize Keys</h3>
              <p className="text-gray-400">Most apps let you customize shortcuts. Set up what works for your workflow.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
