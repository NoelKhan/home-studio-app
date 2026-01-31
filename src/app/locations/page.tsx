'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface Location {
  id: string;
  name: string;
  type: string;
  address: string;
  notes: string;
  pros: string[];
  cons: string[];
  bestTime: string;
  rating: number;
  photos: string[];
  addedAt: string;
}

const LOCATION_TYPES = ['Indoor', 'Outdoor', 'Studio', 'Urban', 'Nature', 'Home', 'Other'];

export default function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    type: 'Indoor',
    address: '',
    notes: '',
    pros: [''],
    cons: [''],
    bestTime: '',
    rating: 3,
    photos: [] as string[]
  });

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-locations');
    if (saved) setLocations(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-locations', JSON.stringify(locations));
  }, [locations]);

  const saveLocation = () => {
    if (!formData.name) return;
    
    const cleanedData = {
      ...formData,
      pros: formData.pros.filter(p => p.trim()),
      cons: formData.cons.filter(c => c.trim())
    };

    if (editingId) {
      setLocations(locations.map(l => 
        l.id === editingId ? { ...cleanedData, id: editingId, addedAt: l.addedAt } : l
      ));
    } else {
      const newLocation: Location = {
        ...cleanedData,
        id: Date.now().toString(),
        addedAt: new Date().toISOString().split('T')[0]
      };
      setLocations([newLocation, ...locations]);
    }
    resetForm();
  };

  const deleteLocation = (id: string) => {
    if (confirm('Delete this location?')) {
      setLocations(locations.filter(l => l.id !== id));
    }
  };

  const editLocation = (location: Location) => {
    setFormData({
      name: location.name,
      type: location.type,
      address: location.address,
      notes: location.notes,
      pros: location.pros.length > 0 ? location.pros : [''],
      cons: location.cons.length > 0 ? location.cons : [''],
      bestTime: location.bestTime,
      rating: location.rating,
      photos: location.photos
    });
    setEditingId(location.id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'Indoor',
      address: '',
      notes: '',
      pros: [''],
      cons: [''],
      bestTime: '',
      rating: 3,
      photos: []
    });
    setEditingId(null);
    setShowForm(false);
  };

  const addPro = () => setFormData({ ...formData, pros: [...formData.pros, ''] });
  const addCon = () => setFormData({ ...formData, cons: [...formData.cons, ''] });
  
  const updatePro = (index: number, value: string) => {
    const newPros = [...formData.pros];
    newPros[index] = value;
    setFormData({ ...formData, pros: newPros });
  };
  
  const updateCon = (index: number, value: string) => {
    const newCons = [...formData.cons];
    newCons[index] = value;
    setFormData({ ...formData, cons: newCons });
  };

  const filteredLocations = filterType === 'All' 
    ? locations 
    : locations.filter(l => l.type === filterType);

  const getTypeEmoji = (type: string) => {
    const emojis: Record<string, string> = {
      'Indoor': '🏠',
      'Outdoor': '🌳',
      'Studio': '📸',
      'Urban': '🏙️',
      'Nature': '🌿',
      'Home': '🏡',
      'Other': '📍'
    };
    return emojis[type] || '📍';
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">📍 Location Scout</h1>
            <p className="text-gray-400">Save potential shoot locations with notes</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + Add Location
          </button>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <button
            onClick={() => setFilterType('All')}
            className={`px-4 py-2 rounded-lg ${filterType === 'All' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            All ({locations.length})
          </button>
          {LOCATION_TYPES.map(type => {
            const count = locations.filter(l => l.type === type).length;
            if (count === 0) return null;
            return (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-lg ${filterType === type ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                {getTypeEmoji(type)} {type} ({count})
              </button>
            );
          })}
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-gray-800 rounded-xl p-6 max-w-lg w-full my-8">
              <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit' : 'Add'} Location</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Location Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    placeholder="e.g., Downtown Alley"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {LOCATION_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Best Time</label>
                    <input
                      type="text"
                      value={formData.bestTime}
                      onChange={(e) => setFormData({...formData, bestTime: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                      placeholder="e.g., Golden hour"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Address/Directions</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    placeholder="Address or how to find it"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({...formData, rating: star})}
                        className={`text-2xl ${star <= formData.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Pros</label>
                  {formData.pros.map((pro, i) => (
                    <input
                      key={i}
                      type="text"
                      value={pro}
                      onChange={(e) => updatePro(i, e.target.value)}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2 mb-2"
                      placeholder="Good lighting, easy parking..."
                    />
                  ))}
                  <button type="button" onClick={addPro} className="text-sm text-blue-400 hover:text-blue-300">
                    + Add pro
                  </button>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Cons</label>
                  {formData.cons.map((con, i) => (
                    <input
                      key={i}
                      type="text"
                      value={con}
                      onChange={(e) => updateCon(i, e.target.value)}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2 mb-2"
                      placeholder="Crowded, limited time..."
                    />
                  ))}
                  <button type="button" onClick={addCon} className="text-sm text-blue-400 hover:text-blue-300">
                    + Add con
                  </button>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    rows={3}
                    placeholder="Additional details, permits needed, contact info..."
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={saveLocation} className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium">
                  {editingId ? 'Update' : 'Save'} Location
                </button>
                <button onClick={resetForm} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Locations List */}
        {filteredLocations.length > 0 ? (
          <div className="space-y-4">
            {filteredLocations.map(location => (
              <div key={location.id} className="bg-gray-800 rounded-xl p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{getTypeEmoji(location.type)}</span>
                      <h3 className="text-xl font-semibold">{location.name}</h3>
                      <span className="text-xs bg-gray-700 px-2 py-0.5 rounded">{location.type}</span>
                    </div>
                    <div className="text-yellow-400 text-sm">
                      {'★'.repeat(location.rating)}{'☆'.repeat(5 - location.rating)}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => editLocation(location)} className="p-2 hover:bg-gray-700 rounded">
                      ✏️
                    </button>
                    <button onClick={() => deleteLocation(location.id)} className="p-2 hover:bg-gray-700 rounded">
                      🗑️
                    </button>
                  </div>
                </div>
                
                {location.address && (
                  <p className="text-gray-400 text-sm mb-3">📍 {location.address}</p>
                )}
                
                {location.bestTime && (
                  <p className="text-blue-400 text-sm mb-3">⏰ Best time: {location.bestTime}</p>
                )}
                
                <div className="grid gap-4 md:grid-cols-2 mb-3">
                  {location.pros.length > 0 && (
                    <div>
                      <h4 className="text-green-400 text-sm font-semibold mb-1">✓ Pros</h4>
                      <ul className="text-sm text-gray-400 space-y-1">
                        {location.pros.map((pro, i) => (
                          <li key={i}>• {pro}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {location.cons.length > 0 && (
                    <div>
                      <h4 className="text-red-400 text-sm font-semibold mb-1">✗ Cons</h4>
                      <ul className="text-sm text-gray-400 space-y-1">
                        {location.cons.map((con, i) => (
                          <li key={i}>• {con}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                
                {location.notes && (
                  <p className="text-sm text-gray-500 border-t border-gray-700 pt-3">{location.notes}</p>
                )}
                
                <p className="text-xs text-gray-600 mt-2">Added {location.addedAt}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-800 rounded-xl p-8 text-center">
            <p className="text-gray-400 mb-4">No locations saved yet</p>
            <p className="text-gray-500 text-sm">Scout interesting spots and save them for future shoots!</p>
          </div>
        )}

        {/* Tips */}
        <div className="mt-8 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">💡 Location Scouting Tips</h2>
          <div className="grid gap-4 md:grid-cols-2 text-sm text-gray-400">
            <div>
              <h3 className="text-white font-medium mb-1">Check Light</h3>
              <p>Visit at different times to see how light changes</p>
            </div>
            <div>
              <h3 className="text-white font-medium mb-1">Note Backgrounds</h3>
              <p>Look for clean backgrounds and interesting textures</p>
            </div>
            <div>
              <h3 className="text-white font-medium mb-1">Check Permissions</h3>
              <p>Know if you need permits for commercial shoots</p>
            </div>
            <div>
              <h3 className="text-white font-medium mb-1">Plan Logistics</h3>
              <p>Parking, power access, restrooms, shelter</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
