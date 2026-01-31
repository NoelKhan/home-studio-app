'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';

interface Favorite {
  id: string;
  type: 'pose' | 'lighting' | 'background' | 'tip' | 'resource';
  title: string;
  description: string;
  page: string;
  addedAt: string;
}

// Sample items that can be favorited
const FAVORITABLE_ITEMS = [
  { id: 'pose-1', type: 'pose', title: 'Classic Headshot', description: 'Shoulders at 45°, chin slightly forward', page: '/poses' },
  { id: 'pose-2', type: 'pose', title: 'Power Pose', description: 'Arms crossed, confident stance', page: '/poses' },
  { id: 'pose-3', type: 'pose', title: 'Relaxed Seated', description: 'Casual seated position, leaning slightly', page: '/poses' },
  { id: 'pose-4', type: 'pose', title: 'Profile Shot', description: 'Side view with chin raised', page: '/poses' },
  { id: 'lighting-1', type: 'lighting', title: 'Window Light Portrait', description: 'Soft natural light from window', page: '/lighting' },
  { id: 'lighting-2', type: 'lighting', title: 'Rembrandt Setup', description: 'Classic 45° key light pattern', page: '/lighting' },
  { id: 'lighting-3', type: 'lighting', title: 'Ring Light Beauty', description: 'Even frontal light for beauty shots', page: '/lighting' },
  { id: 'lighting-4', type: 'lighting', title: 'Clamshell Lighting', description: 'Two lights for glamour look', page: '/lighting' },
  { id: 'bg-1', type: 'background', title: 'Seamless White', description: 'Clean white paper backdrop', page: '/backgrounds' },
  { id: 'bg-2', type: 'background', title: 'Gray Muslin', description: 'Neutral textured backdrop', page: '/backgrounds' },
  { id: 'bg-3', type: 'background', title: 'Exposed Brick Wall', description: 'Urban textured background', page: '/backgrounds' },
  { id: 'tip-1', type: 'tip', title: 'Focus on Eyes', description: 'Always focus on the nearest eye for portraits', page: '/troubleshoot' },
  { id: 'tip-2', type: 'tip', title: 'Expose for Highlights', description: 'Protect highlights, recover shadows in post', page: '/troubleshoot' },
  { id: 'tip-3', type: 'tip', title: 'Check Histogram', description: 'Don\'t rely on LCD - use histogram', page: '/quick-ref' },
  { id: 'resource-1', type: 'resource', title: 'Peter McKinnon', description: 'YouTube channel for creative tutorials', page: '/resources' },
  { id: 'resource-2', type: 'resource', title: 'Mango Street', description: 'Portrait and lighting tutorials', page: '/resources' },
] as const;

type FavoritableItem = typeof FAVORITABLE_ITEMS[number];

const TYPE_INFO = {
  pose: { emoji: '🎭', label: 'Poses', color: 'bg-pink-900/30 border-pink-800' },
  lighting: { emoji: '💡', label: 'Lighting', color: 'bg-amber-900/30 border-amber-800' },
  background: { emoji: '🎨', label: 'Backgrounds', color: 'bg-green-900/30 border-green-800' },
  tip: { emoji: '💡', label: 'Tips', color: 'bg-blue-900/30 border-blue-800' },
  resource: { emoji: '🔗', label: 'Resources', color: 'bg-purple-900/30 border-purple-800' },
};

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [addType, setAddType] = useState<string>('pose');

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (item: FavoritableItem) => {
    if (favorites.some(f => f.id === item.id)) return;
    
    const favorite: Favorite = {
      ...item,
      type: item.type,
      addedAt: new Date().toISOString().split('T')[0]
    };
    setFavorites([favorite, ...favorites]);
  };

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(f => f.id !== id));
  };

  const isFavorited = (id: string) => favorites.some(f => f.id === id);

  const filteredFavorites = selectedType === 'all' 
    ? favorites 
    : favorites.filter(f => f.type === selectedType);

  const availableItems = FAVORITABLE_ITEMS.filter(item => 
    item.type === addType && !isFavorited(item.id)
  );

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">⭐ Favorites</h1>
            <p className="text-gray-400">Your bookmarked poses, setups, and tips</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + Add Favorite
          </button>
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <button
            onClick={() => setSelectedType('all')}
            className={`px-3 py-1 rounded-full text-sm ${
              selectedType === 'all' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            All ({favorites.length})
          </button>
          {Object.entries(TYPE_INFO).map(([type, info]) => {
            const count = favorites.filter(f => f.type === type).length;
            return (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1 rounded-full text-sm ${
                  selectedType === type ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {info.emoji} {info.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Add Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto">
              <h2 className="text-xl font-semibold mb-4">Add to Favorites</h2>
              
              <div className="flex gap-2 mb-4">
                {Object.entries(TYPE_INFO).map(([type, info]) => (
                  <button
                    key={type}
                    onClick={() => setAddType(type)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      addType === type ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                  >
                    {info.emoji} {info.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2 mb-4">
                {availableItems.length > 0 ? (
                  availableItems.map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        addFavorite(item);
                        setShowAddModal(false);
                      }}
                      className="w-full text-left bg-gray-700 hover:bg-gray-600 rounded-lg p-3 transition"
                    >
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-gray-400">{item.description}</p>
                    </button>
                  ))
                ) : (
                  <p className="text-gray-400 text-center py-4">
                    All {TYPE_INFO[addType as keyof typeof TYPE_INFO]?.label.toLowerCase()} already favorited!
                  </p>
                )}
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="w-full py-2 bg-gray-700 hover:bg-gray-600 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Favorites List */}
        {filteredFavorites.length > 0 ? (
          <div className="space-y-3">
            {filteredFavorites.map(favorite => {
              const info = TYPE_INFO[favorite.type];
              return (
                <div key={favorite.id} className={`${info.color} border rounded-lg p-4`}>
                  <div className="flex items-start justify-between">
                    <Link href={favorite.page} className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span>{info.emoji}</span>
                        <h3 className="font-semibold">{favorite.title}</h3>
                        <span className="text-xs bg-gray-700 px-2 py-0.5 rounded">{info.label}</span>
                      </div>
                      <p className="text-sm text-gray-400">{favorite.description}</p>
                      <p className="text-xs text-gray-500 mt-1">Added {favorite.addedAt}</p>
                    </Link>
                    <button
                      onClick={() => removeFavorite(favorite.id)}
                      className="text-yellow-400 hover:text-yellow-300 text-xl ml-4"
                      title="Remove from favorites"
                    >
                      ★
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-gray-800 rounded-xl p-8 text-center">
            <p className="text-gray-400 text-lg mb-2">No favorites yet</p>
            <p className="text-gray-500 text-sm mb-4">
              Save your favorite poses, lighting setups, and tips for quick reference
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg"
            >
              Add Your First Favorite
            </button>
          </div>
        )}

        {/* Tips */}
        <div className="mt-8 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">💡 Using Favorites</h2>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>• Save poses you want to try in your next shoot</li>
            <li>• Bookmark lighting setups that work well in your space</li>
            <li>• Keep tips handy that you want to remember</li>
            <li>• Build a personal reference library over time</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
