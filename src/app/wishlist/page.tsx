'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface WishlistItem {
  id: string;
  name: string;
  category: string;
  price: number;
  priority: 'high' | 'medium' | 'low';
  url: string;
  notes: string;
  addedAt: string;
}

type PriorityType = WishlistItem['priority'];

const CATEGORIES = ['Lens', 'Lighting', 'Tripod/Support', 'Backdrop', 'Audio', 'Accessories', 'Storage', 'Other'];
const PRIORITIES: { value: PriorityType; label: string; color: string; badge: string }[] = [
  { value: 'high', label: 'High', color: 'bg-red-900/30 border-red-800', badge: 'bg-red-600' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-900/30 border-yellow-800', badge: 'bg-yellow-600' },
  { value: 'low', label: 'Low', color: 'bg-green-900/30 border-green-800', badge: 'bg-green-600' },
];

const SUGGESTED_ITEMS = [
  { name: 'Canon EF 50mm f/1.8 STM', category: 'Lens', price: 125 },
  { name: 'Canon EF-S 24mm f/2.8 STM', category: 'Lens', price: 149 },
  { name: 'Godox TT685C Flash', category: 'Lighting', price: 110 },
  { name: 'Neewer Ring Light 18"', category: 'Lighting', price: 90 },
  { name: 'Godox SL-60W LED', category: 'Lighting', price: 130 },
  { name: 'Manfrotto Compact Tripod', category: 'Tripod/Support', price: 80 },
  { name: 'Savage 53" White Seamless', category: 'Backdrop', price: 40 },
  { name: 'V-flat Collapsible', category: 'Backdrop', price: 100 },
  { name: 'Rode VideoMicro', category: 'Audio', price: 60 },
  { name: 'Peak Design Slide Strap', category: 'Accessories', price: 65 },
  { name: 'Extra LP-E8 Battery', category: 'Accessories', price: 25 },
  { name: 'SanDisk 64GB SD Card', category: 'Storage', price: 15 },
];

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'priority' | 'price' | 'date'>('priority');
  const [formData, setFormData] = useState<{
    name: string;
    category: string;
    price: number;
    priority: PriorityType;
    url: string;
    notes: string;
  }>({
    name: '',
    category: 'Lens',
    price: 0,
    priority: 'medium',
    url: '',
    notes: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-wishlist');
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-wishlist', JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    if (!formData.name) return;
    const item: WishlistItem = {
      id: Date.now().toString(),
      ...formData,
      addedAt: new Date().toISOString().split('T')[0]
    };
    setItems([item, ...items]);
    setFormData({ name: '', category: 'Lens', price: 0, priority: 'medium', url: '', notes: '' });
    setShowForm(false);
  };

  const addSuggested = (suggestion: typeof SUGGESTED_ITEMS[0]) => {
    const item: WishlistItem = {
      id: Date.now().toString(),
      name: suggestion.name,
      category: suggestion.category,
      price: suggestion.price,
      priority: 'medium',
      url: '',
      notes: '',
      addedAt: new Date().toISOString().split('T')[0]
    };
    setItems([item, ...items]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const updatePriority = (id: string, priority: WishlistItem['priority']) => {
    setItems(items.map(i => i.id === id ? { ...i, priority } : i));
  };

  const filteredItems = items.filter(i => filterCategory === 'all' || i.category === filterCategory);
  
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'priority') {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.priority] - order[b.priority];
    }
    if (sortBy === 'price') return b.price - a.price;
    return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
  });

  const totalCost = items.reduce((sum, i) => sum + i.price, 0);
  const highPriorityTotal = items.filter(i => i.priority === 'high').reduce((sum, i) => sum + i.price, 0);

  const existingNames = items.map(i => i.name.toLowerCase());
  const availableSuggestions = SUGGESTED_ITEMS.filter(s => !existingNames.includes(s.name.toLowerCase()));

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">🎁 Equipment Wishlist</h1>
            <p className="text-gray-400">Track gear you want to buy</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + Add Item
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold">{items.length}</p>
            <p className="text-sm text-gray-400">Items</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-green-400">${totalCost.toLocaleString()}</p>
            <p className="text-sm text-gray-400">Total</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-red-400">${highPriorityTotal.toLocaleString()}</p>
            <p className="text-sm text-gray-400">High Priority</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-gray-800 rounded-lg px-4 py-2"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="bg-gray-800 rounded-lg px-4 py-2"
          >
            <option value="priority">Sort by Priority</option>
            <option value="price">Sort by Price</option>
            <option value="date">Sort by Date Added</option>
          </select>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full">
              <h2 className="text-xl font-semibold mb-4">Add to Wishlist</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Item Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    placeholder="e.g., Canon 50mm f/1.8"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Price ($)</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value) || 0})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Priority</label>
                  <div className="flex gap-2">
                    {PRIORITIES.map(p => (
                      <button
                        key={p.value}
                        type="button"
                        onClick={() => setFormData({...formData, priority: p.value as WishlistItem['priority']})}
                        className={`flex-1 py-2 rounded-lg ${formData.priority === p.value ? p.badge : 'bg-gray-700'}`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Link (optional)</label>
                  <input
                    type="url"
                    value={formData.url}
                    onChange={(e) => setFormData({...formData, url: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Notes (optional)</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    rows={2}
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={addItem} className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium">
                  Add Item
                </button>
                <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Items List */}
        {sortedItems.length > 0 ? (
          <div className="space-y-3 mb-8">
            {sortedItems.map(item => {
              const priorityInfo = PRIORITIES.find(p => p.value === item.priority)!;
              return (
                <div key={item.id} className={`${priorityInfo.color} border rounded-lg p-4`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded ${priorityInfo.badge}`}>
                          {priorityInfo.label}
                        </span>
                        <span className="text-xs bg-gray-700 px-2 py-0.5 rounded">{item.category}</span>
                      </div>
                      {item.notes && <p className="text-sm text-gray-400">{item.notes}</p>}
                      <p className="text-xs text-gray-500 mt-1">Added {item.addedAt}</p>
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      <p className="text-xl font-bold text-green-400">${item.price}</p>
                      {item.url && (
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                          🔗
                        </a>
                      )}
                      <select
                        value={item.priority}
                        onChange={(e) => updatePriority(item.id, e.target.value as WishlistItem['priority'])}
                        className="bg-gray-700 rounded px-2 py-1 text-sm"
                      >
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                      <button onClick={() => removeItem(item.id)} className="text-gray-500 hover:text-red-400">
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-gray-800 rounded-xl p-8 text-center mb-8">
            <p className="text-gray-400">No items in wishlist yet</p>
          </div>
        )}

        {/* Suggested Items */}
        {availableSuggestions.length > 0 && (
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">💡 Suggested for Canon 550D</h2>
            <div className="grid gap-2 md:grid-cols-2">
              {availableSuggestions.slice(0, 6).map((item, i) => (
                <button
                  key={i}
                  onClick={() => addSuggested(item)}
                  className="flex items-center justify-between bg-gray-700 hover:bg-gray-600 rounded-lg p-3 text-left transition"
                >
                  <div>
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-gray-400">{item.category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-400 font-bold">${item.price}</span>
                    <span className="text-blue-400">+</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
