'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface BudgetItem {
  id: string;
  name: string;
  category: string;
  price: number;
  purchased: boolean;
  priority: 'essential' | 'recommended' | 'nice-to-have';
  notes: string;
}

const DEFAULT_ITEMS: BudgetItem[] = [
  // Essential
  { id: '1', name: 'Canon EF 50mm f/1.8 STM', category: 'Lens', price: 125, purchased: false, priority: 'essential', notes: 'Best bang for buck portrait lens' },
  { id: '2', name: 'Ring Light 18"', category: 'Lighting', price: 80, purchased: false, priority: 'essential', notes: 'Neewer or similar brand' },
  { id: '3', name: '5-in-1 Reflector', category: 'Modifier', price: 25, purchased: false, priority: 'essential', notes: 'Gold, silver, white, black, translucent' },
  { id: '4', name: 'Tripod', category: 'Support', price: 50, purchased: false, priority: 'essential', notes: 'With phone mount for remote viewing' },
  { id: '5', name: 'Memory Card 32GB', category: 'Storage', price: 15, purchased: false, priority: 'essential', notes: 'Class 10 or faster' },
  
  // Recommended
  { id: '6', name: 'Softbox Kit', category: 'Lighting', price: 60, purchased: false, priority: 'recommended', notes: '20x28 inch continuous lighting' },
  { id: '7', name: 'White Seamless Paper', category: 'Background', price: 30, purchased: false, priority: 'recommended', notes: '53" x 36 feet roll' },
  { id: '8', name: 'Backdrop Stand', category: 'Background', price: 40, purchased: false, priority: 'recommended', notes: 'Adjustable width and height' },
  { id: '9', name: 'Remote Shutter', category: 'Accessory', price: 20, purchased: false, priority: 'recommended', notes: 'Wireless or cable release' },
  { id: '10', name: 'Spare Battery', category: 'Power', price: 25, purchased: false, priority: 'recommended', notes: 'LP-E8 compatible' },
  
  // Nice to Have
  { id: '11', name: 'LED Panel Light', category: 'Lighting', price: 45, purchased: false, priority: 'nice-to-have', notes: 'Dimmable with color temp control' },
  { id: '12', name: 'C-Stand', category: 'Support', price: 100, purchased: false, priority: 'nice-to-have', notes: 'Professional grade' },
  { id: '13', name: 'Gray Card', category: 'Accessory', price: 15, purchased: false, priority: 'nice-to-have', notes: 'For white balance calibration' },
  { id: '14', name: 'Lens Cleaning Kit', category: 'Maintenance', price: 15, purchased: false, priority: 'nice-to-have', notes: 'Blower, cloth, solution' },
  { id: '15', name: 'Camera Bag', category: 'Storage', price: 40, purchased: false, priority: 'nice-to-have', notes: 'Padded compartments' },
];

const STORAGE_KEY = 'home-studio-budget';

export default function BudgetPage() {
  const [items, setItems] = useState<BudgetItem[]>(DEFAULT_ITEMS);
  const [budget, setBudget] = useState(500);
  const [newItem, setNewItem] = useState({ name: '', category: '', price: 0, priority: 'nice-to-have' as const, notes: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      setItems(data.items || DEFAULT_ITEMS);
      setBudget(data.budget || 500);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, budget }));
  }, [items, budget]);

  const togglePurchased = (id: string) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, purchased: !item.purchased } : item
    ));
  };

  const addItem = () => {
    if (!newItem.name || !newItem.price) return;
    const item: BudgetItem = {
      ...newItem,
      id: Date.now().toString(),
      purchased: false,
    };
    setItems(prev => [...prev, item]);
    setNewItem({ name: '', category: '', price: 0, priority: 'nice-to-have', notes: '' });
    setShowAddForm(false);
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const totalCost = items.reduce((sum, item) => sum + item.price, 0);
  const purchasedCost = items.filter(item => item.purchased).reduce((sum, item) => sum + item.price, 0);
  const remainingBudget = budget - purchasedCost;
  const essentialCost = items.filter(i => i.priority === 'essential' && !i.purchased).reduce((s, i) => s + i.price, 0);

  const priorityColors = {
    'essential': 'bg-red-600',
    'recommended': 'bg-yellow-600',
    'nice-to-have': 'bg-blue-600',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">💰 Budget Calculator</h1>
          <p className="text-gray-300">Track equipment purchases and plan your home studio budget</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Budget Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <p className="text-gray-400 text-sm mb-1">Total Budget</p>
            <div className="flex items-center gap-2">
              <span className="text-white text-2xl font-bold">$</span>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(parseInt(e.target.value) || 0)}
                className="bg-slate-800 border border-slate-600 rounded px-2 py-1 text-white text-2xl font-bold w-24"
              />
            </div>
          </div>
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <p className="text-gray-400 text-sm mb-1">Spent</p>
            <p className="text-green-400 text-3xl font-bold">${purchasedCost}</p>
          </div>
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <p className="text-gray-400 text-sm mb-1">Remaining</p>
            <p className={`text-3xl font-bold ${remainingBudget < 0 ? 'text-red-400' : 'text-blue-400'}`}>
              ${remainingBudget}
            </p>
          </div>
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <p className="text-gray-400 text-sm mb-1">Essential Items Left</p>
            <p className="text-amber-400 text-3xl font-bold">${essentialCost}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-slate-700 rounded-lg p-4 border border-slate-600 mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Budget Used</span>
            <span>{Math.round((purchasedCost / budget) * 100)}%</span>
          </div>
          <div className="bg-slate-800 rounded-full h-4 overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ${purchasedCost > budget ? 'bg-red-500' : 'bg-gradient-to-r from-green-500 to-emerald-500'}`}
              style={{ width: `${Math.min((purchasedCost / budget) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Add Item Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold"
          >
            + Add Custom Item
          </button>
        </div>

        {/* Add Item Form */}
        {showAddForm && (
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600 mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Add New Item</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Item name"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                className="bg-slate-800 border border-slate-600 rounded px-4 py-2 text-white"
              />
              <input
                type="text"
                placeholder="Category"
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                className="bg-slate-800 border border-slate-600 rounded px-4 py-2 text-white"
              />
              <input
                type="number"
                placeholder="Price ($)"
                value={newItem.price || ''}
                onChange={(e) => setNewItem({ ...newItem, price: parseInt(e.target.value) || 0 })}
                className="bg-slate-800 border border-slate-600 rounded px-4 py-2 text-white"
              />
              <select
                value={newItem.priority}
                onChange={(e) => setNewItem({ ...newItem, priority: e.target.value as any })}
                className="bg-slate-800 border border-slate-600 rounded px-4 py-2 text-white"
              >
                <option value="essential">Essential</option>
                <option value="recommended">Recommended</option>
                <option value="nice-to-have">Nice to Have</option>
              </select>
              <input
                type="text"
                placeholder="Notes"
                value={newItem.notes}
                onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                className="bg-slate-800 border border-slate-600 rounded px-4 py-2 text-white"
              />
              <button
                onClick={addItem}
                className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded font-semibold"
              >
                Add Item
              </button>
            </div>
          </div>
        )}

        {/* Items List by Priority */}
        {(['essential', 'recommended', 'nice-to-have'] as const).map(priority => {
          const priorityItems = items.filter(item => item.priority === priority);
          const priorityTotal = priorityItems.reduce((sum, item) => sum + item.price, 0);
          
          return (
            <div key={priority} className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className={`${priorityColors[priority]} px-3 py-1 rounded text-white text-sm font-semibold capitalize`}>
                  {priority.replace('-', ' ')}
                </span>
                <span className="text-gray-400">
                  Total: ${priorityTotal}
                </span>
              </div>
              
              <div className="space-y-2">
                {priorityItems.map(item => (
                  <div 
                    key={item.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border transition ${
                      item.purchased 
                        ? 'bg-green-900 bg-opacity-20 border-green-700' 
                        : 'bg-slate-700 border-slate-600'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={item.purchased}
                      onChange={() => togglePurchased(item.id)}
                      className="w-5 h-5"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${item.purchased ? 'text-green-400 line-through' : 'text-white'}`}>
                          {item.name}
                        </span>
                        <span className="text-gray-500 text-sm">({item.category})</span>
                      </div>
                      {item.notes && <p className="text-gray-400 text-sm">{item.notes}</p>}
                    </div>
                    <span className={`text-xl font-bold ${item.purchased ? 'text-green-400' : 'text-white'}`}>
                      ${item.price}
                    </span>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-red-400 hover:text-red-300 px-2"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Budget Tips */}
        <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
          <h2 className="text-xl font-bold text-white mb-4">💡 Budget Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">Start Essential</h3>
              <p className="text-sm">Buy essential items first - you can create professional results with just a 50mm lens, reflector, and natural light.</p>
            </div>
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">Buy Used</h3>
              <p className="text-sm">Check eBay, Facebook Marketplace, and KEH for used lenses and lighting - save 30-50%.</p>
            </div>
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">DIY First</h3>
              <p className="text-sm">Try DIY solutions before buying - foam boards as reflectors, bedsheets as backdrops.</p>
            </div>
            <div className="bg-slate-800 p-4 rounded">
              <h3 className="text-white font-semibold mb-2">Bundle Deals</h3>
              <p className="text-sm">Look for lighting kits that include stands, softboxes, and bulbs together.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
