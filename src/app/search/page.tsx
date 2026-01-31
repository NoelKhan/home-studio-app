'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';

interface SearchResult {
  title: string;
  description: string;
  page: string;
  category: string;
  keywords: string[];
}

const SEARCHABLE_CONTENT: SearchResult[] = [
  // Equipment
  { title: 'Canon 550D Specifications', description: '18MP APS-C sensor, ISO 100-6400, 9-point AF', page: '/equipment', category: 'Equipment', keywords: ['canon', '550d', 't2i', 'specs', 'sensor', 'megapixel', 'iso', 'autofocus'] },
  { title: 'Recommended Lenses', description: '50mm f/1.8, 85mm, kit lens guides', page: '/equipment', category: 'Equipment', keywords: ['lens', '50mm', '85mm', 'prime', 'zoom', 'aperture', 'nifty fifty'] },
  { title: 'Tripod Guide', description: 'Choosing tripods for home studio', page: '/equipment', category: 'Equipment', keywords: ['tripod', 'stability', 'ball head', 'support'] },
  
  // Lighting
  { title: 'Window Light Setup', description: 'Using natural window light for portraits', page: '/lighting', category: 'Lighting', keywords: ['window', 'natural', 'daylight', 'soft light', 'diffusion'] },
  { title: 'Ring Light Portrait', description: 'Ring light setup for beauty shots', page: '/lighting', category: 'Lighting', keywords: ['ring light', 'beauty', 'catchlight', 'even lighting'] },
  { title: 'Two Light Setup', description: 'Key and fill light configuration', page: '/lighting', category: 'Lighting', keywords: ['two light', 'key', 'fill', 'ratio', 'studio'] },
  { title: 'Rembrandt Lighting', description: 'Classic portrait lighting pattern', page: '/lighting', category: 'Lighting', keywords: ['rembrandt', 'triangle', 'dramatic', 'classic', 'shadow'] },
  { title: 'Butterfly Lighting', description: 'Beauty and glamour lighting setup', page: '/lighting', category: 'Lighting', keywords: ['butterfly', 'paramount', 'beauty', 'glamour', 'above'] },
  
  // Poses
  { title: 'Headshot Poses', description: 'Professional headshot positioning', page: '/poses', category: 'Poses', keywords: ['headshot', 'professional', 'linkedin', 'business', 'corporate'] },
  { title: 'Self Portrait Poses', description: 'Poses optimized for self-shooting', page: '/poses', category: 'Poses', keywords: ['self portrait', 'timer', 'solo', 'yourself'] },
  { title: 'Couple Poses', description: 'Posing guides for two people', page: '/poses', category: 'Poses', keywords: ['couple', 'two people', 'engagement', 'romantic'] },
  { title: 'Product Photography Angles', description: 'Best angles for product shots', page: '/poses', category: 'Poses', keywords: ['product', 'flat lay', 'angles', '45 degree', 'overhead'] },
  
  // Backgrounds
  { title: 'Seamless Paper Backdrops', description: 'Using paper rolls for clean backgrounds', page: '/backgrounds', category: 'Backgrounds', keywords: ['seamless', 'paper', 'backdrop', 'roll', 'white', 'gray'] },
  { title: 'DIY Backdrops', description: 'Making your own backgrounds cheaply', page: '/backgrounds', category: 'Backgrounds', keywords: ['diy', 'cheap', 'homemade', 'fabric', 'sheet', 'budget'] },
  { title: 'Textured Backgrounds', description: 'Adding interest with texture', page: '/backgrounds', category: 'Backgrounds', keywords: ['texture', 'brick', 'wood', 'canvas', 'muslin'] },
  
  // Space
  { title: 'Small Space Solutions', description: 'Setting up in apartments and small rooms', page: '/space-planning', category: 'Space', keywords: ['small', 'apartment', 'limited', 'compact', 'room'] },
  { title: 'Furniture Movement Tips', description: 'Optimizing existing furniture for shoots', page: '/space-planning', category: 'Space', keywords: ['furniture', 'move', 'rearrange', 'couch', 'table'] },
  { title: 'Portable Setup', description: 'Equipment that packs away easily', page: '/space-planning', category: 'Space', keywords: ['portable', 'collapsible', 'pack', 'store', 'fold'] },
  
  // Tools
  { title: 'Shoot Timer', description: 'Countdown timer for self portraits', page: '/timer', category: 'Tools', keywords: ['timer', 'countdown', 'self portrait', 'interval', 'delay'] },
  { title: 'Pre-Shoot Checklist', description: 'Equipment and setup checklist', page: '/checklist', category: 'Tools', keywords: ['checklist', 'prepare', 'ready', 'before', 'list'] },
  { title: 'Budget Calculator', description: 'Track equipment spending', page: '/budget', category: 'Tools', keywords: ['budget', 'cost', 'money', 'price', 'expense', 'calculator'] },
  { title: 'Quick Reference Cards', description: 'Printable camera settings cheat sheets', page: '/quick-ref', category: 'Tools', keywords: ['reference', 'cheat sheet', 'print', 'settings', 'quick'] },
  { title: 'Shot List Templates', description: 'Pre-made shot lists for sessions', page: '/shot-lists', category: 'Tools', keywords: ['shot list', 'template', 'session', 'plan', 'headshot', 'product'] },
  
  // Troubleshooting
  { title: 'Blurry Photos Fix', description: 'Solutions for out-of-focus images', page: '/troubleshoot', category: 'Help', keywords: ['blurry', 'soft', 'focus', 'sharp', 'motion blur'] },
  { title: 'Exposure Problems', description: 'Too dark or too bright solutions', page: '/troubleshoot', category: 'Help', keywords: ['exposure', 'dark', 'bright', 'underexposed', 'overexposed'] },
  { title: 'White Balance Issues', description: 'Fixing color cast problems', page: '/troubleshoot', category: 'Help', keywords: ['white balance', 'color', 'orange', 'blue', 'temperature', 'kelvin'] },
  { title: 'Noise and Grain', description: 'Reducing image noise', page: '/troubleshoot', category: 'Help', keywords: ['noise', 'grain', 'iso', 'high iso', 'clean'] },
  
  // Other
  { title: 'Social Media Dimensions', description: 'Optimal sizes for Instagram, LinkedIn, etc', page: '/social', category: 'Export', keywords: ['instagram', 'linkedin', 'facebook', 'social', 'crop', 'dimensions', 'size'] },
  { title: 'Print Size Calculator', description: 'Calculate optimal print sizes from resolution', page: '/print-calc', category: 'Export', keywords: ['print', 'size', 'dpi', 'resolution', 'quality', 'poster'] },
  { title: 'Before/After Gallery', description: 'Editing tutorials and examples', page: '/gallery', category: 'Editing', keywords: ['editing', 'before', 'after', 'retouch', 'lightroom', 'photoshop'] },
  { title: 'Session Notes', description: 'Log what worked in your shoots', page: '/notes', category: 'Tools', keywords: ['notes', 'log', 'journal', 'session', 'review'] },
  { title: 'Export/Import Backup', description: 'Backup and restore app data', page: '/backup', category: 'Tools', keywords: ['backup', 'export', 'import', 'save', 'restore', 'json'] },
  { title: 'Model Release Form', description: 'Generate model release documents', page: '/release', category: 'Legal', keywords: ['model release', 'form', 'legal', 'permission', 'contract'] },
  { title: 'Daylight Calculator', description: 'Golden hour and blue hour times', page: '/daylight', category: 'Tools', keywords: ['daylight', 'golden hour', 'blue hour', 'sunrise', 'sunset', 'sun'] },
  { title: 'Gear Maintenance', description: 'Cleaning and maintenance reminders', page: '/maintenance', category: 'Tools', keywords: ['maintenance', 'clean', 'sensor', 'lens', 'dust', 'care'] },
  { title: 'Learning Resources', description: 'YouTube, tutorials, and courses', page: '/resources', category: 'Learn', keywords: ['learn', 'youtube', 'tutorial', 'course', 'education', 'resource'] },
];

export default function SearchPage() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return [];
    
    const searchTerms = query.toLowerCase().split(' ').filter(t => t.length > 1);
    
    return SEARCHABLE_CONTENT.filter(item => {
      const searchText = `${item.title} ${item.description} ${item.keywords.join(' ')}`.toLowerCase();
      return searchTerms.every(term => searchText.includes(term));
    }).sort((a, b) => {
      // Prioritize title matches
      const aTitle = a.title.toLowerCase().includes(query.toLowerCase()) ? 1 : 0;
      const bTitle = b.title.toLowerCase().includes(query.toLowerCase()) ? 1 : 0;
      return bTitle - aTitle;
    });
  }, [query]);

  const categories = [...new Set(SEARCHABLE_CONTENT.map(c => c.category))];

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">🔍 Search</h1>
        <p className="text-gray-400 mb-8">Find guides, tips, and tools across the app</p>

        {/* Search Input */}
        <div className="relative mb-8">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for lighting, poses, settings, troubleshooting..."
            className="w-full bg-gray-800 rounded-xl px-6 py-4 text-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* Results */}
        {query.trim() ? (
          <>
            <p className="text-gray-400 mb-4">
              {results.length} result{results.length !== 1 ? 's' : ''} for &quot;{query}&quot;
            </p>
            
            {results.length > 0 ? (
              <div className="space-y-3">
                {results.map((result, index) => (
                  <Link key={index} href={result.page}>
                    <div className="bg-gray-800 rounded-lg p-4 hover:bg-gray-750 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{result.title}</h3>
                          <p className="text-gray-400 text-sm">{result.description}</p>
                        </div>
                        <span className="text-xs bg-gray-700 px-2 py-1 rounded shrink-0 ml-4">
                          {result.category}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-gray-800 rounded-xl p-8 text-center">
                <p className="text-gray-400">No results found for &quot;{query}&quot;</p>
                <p className="text-gray-500 text-sm mt-2">Try different keywords or browse categories below</p>
              </div>
            )}
          </>
        ) : (
          /* Browse Categories */
          <div>
            <h2 className="text-lg font-semibold mb-4">Browse by Category</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {categories.map(category => {
                const items = SEARCHABLE_CONTENT.filter(c => c.category === category);
                return (
                  <div key={category} className="bg-gray-800 rounded-xl p-4">
                    <h3 className="font-semibold mb-3">{category}</h3>
                    <div className="space-y-2">
                      {items.slice(0, 4).map((item, i) => (
                        <Link key={i} href={item.page}>
                          <p className="text-sm text-gray-400 hover:text-white cursor-pointer">
                            → {item.title}
                          </p>
                        </Link>
                      ))}
                      {items.length > 4 && (
                        <p className="text-xs text-gray-500">+{items.length - 4} more</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Quick Searches */}
        <div className="mt-8 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Popular Searches</h2>
          <div className="flex flex-wrap gap-2">
            {['lighting', 'blurry', 'golden hour', 'headshot', 'white balance', 'instagram', 'timer', 'iso'].map(term => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-full text-sm"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
