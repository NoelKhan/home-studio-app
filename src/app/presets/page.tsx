'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface CameraPreset {
  id: string;
  name: string;
  category: string;
  iso: number;
  aperture: string;
  shutter: string;
  whiteBalance: string;
  focusMode: string;
  driveMode: string;
  meteringMode: string;
  pictureStyle: string;
  notes: string;
  isDefault?: boolean;
}

const DEFAULT_PRESETS: CameraPreset[] = [
  {
    id: 'default-1',
    name: 'Portrait - Window Light',
    category: 'Portrait',
    iso: 400,
    aperture: 'f/2.8',
    shutter: '1/125',
    whiteBalance: 'Daylight',
    focusMode: 'One Shot',
    driveMode: 'Single',
    meteringMode: 'Evaluative',
    pictureStyle: 'Portrait',
    notes: 'Subject near window, reflector on shadow side',
    isDefault: true
  },
  {
    id: 'default-2',
    name: 'Portrait - Studio Flash',
    category: 'Portrait',
    iso: 100,
    aperture: 'f/8',
    shutter: '1/200',
    whiteBalance: 'Flash',
    focusMode: 'One Shot',
    driveMode: 'Single',
    meteringMode: 'Evaluative',
    pictureStyle: 'Portrait',
    notes: 'Max sync speed for flash, lower ISO for quality',
    isDefault: true
  },
  {
    id: 'default-3',
    name: 'Product - Flat Lay',
    category: 'Product',
    iso: 100,
    aperture: 'f/11',
    shutter: '1/60',
    whiteBalance: 'Custom',
    focusMode: 'One Shot',
    driveMode: 'Single',
    meteringMode: 'Evaluative',
    pictureStyle: 'Neutral',
    notes: 'Tripod required, use timer to avoid shake',
    isDefault: true
  },
  {
    id: 'default-4',
    name: 'Product - White Background',
    category: 'Product',
    iso: 100,
    aperture: 'f/8',
    shutter: '1/125',
    whiteBalance: 'Flash',
    focusMode: 'One Shot',
    driveMode: 'Single',
    meteringMode: 'Evaluative',
    pictureStyle: 'Neutral',
    notes: 'Overexpose background 1-2 stops for pure white',
    isDefault: true
  },
  {
    id: 'default-5',
    name: 'Self Portrait - Timer',
    category: 'Self Portrait',
    iso: 800,
    aperture: 'f/4',
    shutter: '1/100',
    whiteBalance: 'Auto',
    focusMode: 'One Shot',
    driveMode: '10s Timer',
    meteringMode: 'Center-weighted',
    pictureStyle: 'Portrait',
    notes: 'Pre-focus on stand-in object at your position',
    isDefault: true
  },
  {
    id: 'default-6',
    name: 'Headshot - Ring Light',
    category: 'Portrait',
    iso: 200,
    aperture: 'f/5.6',
    shutter: '1/125',
    whiteBalance: 'Auto',
    focusMode: 'One Shot',
    driveMode: 'Single',
    meteringMode: 'Evaluative',
    pictureStyle: 'Portrait',
    notes: 'Even lighting, shoot through ring for catchlights',
    isDefault: true
  },
];

const CATEGORIES = ['All', 'Portrait', 'Product', 'Self Portrait', 'Food', 'Creative', 'Other'];
const WHITE_BALANCES = ['Auto', 'Daylight', 'Shade', 'Cloudy', 'Tungsten', 'Fluorescent', 'Flash', 'Custom'];
const FOCUS_MODES = ['One Shot', 'AI Servo', 'AI Focus', 'Manual'];
const DRIVE_MODES = ['Single', 'Continuous', '10s Timer', '2s Timer', 'Remote'];
const METERING_MODES = ['Evaluative', 'Partial', 'Spot', 'Center-weighted'];
const PICTURE_STYLES = ['Standard', 'Portrait', 'Landscape', 'Neutral', 'Faithful', 'Monochrome'];

export default function PresetsPage() {
  const [presets, setPresets] = useState<CameraPreset[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<CameraPreset, 'id'>>({
    name: '',
    category: 'Portrait',
    iso: 400,
    aperture: 'f/2.8',
    shutter: '1/125',
    whiteBalance: 'Auto',
    focusMode: 'One Shot',
    driveMode: 'Single',
    meteringMode: 'Evaluative',
    pictureStyle: 'Standard',
    notes: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-presets');
    if (saved) {
      const userPresets = JSON.parse(saved);
      setPresets([...DEFAULT_PRESETS, ...userPresets]);
    } else {
      setPresets(DEFAULT_PRESETS);
    }
  }, []);

  const saveUserPresets = (allPresets: CameraPreset[]) => {
    const userPresets = allPresets.filter(p => !p.isDefault);
    localStorage.setItem('home-studio-presets', JSON.stringify(userPresets));
  };

  const savePreset = () => {
    if (!formData.name) return;
    
    if (editingId) {
      const updated = presets.map(p => p.id === editingId ? { ...formData, id: editingId } : p);
      setPresets(updated);
      saveUserPresets(updated);
    } else {
      const newPreset: CameraPreset = { ...formData, id: Date.now().toString() };
      const updated = [...presets, newPreset];
      setPresets(updated);
      saveUserPresets(updated);
    }
    
    resetForm();
  };

  const deletePreset = (id: string) => {
    const preset = presets.find(p => p.id === id);
    if (preset?.isDefault) return;
    if (confirm('Delete this preset?')) {
      const updated = presets.filter(p => p.id !== id);
      setPresets(updated);
      saveUserPresets(updated);
    }
  };

  const editPreset = (preset: CameraPreset) => {
    if (preset.isDefault) return;
    setFormData(preset);
    setEditingId(preset.id);
    setShowForm(true);
  };

  const duplicatePreset = (preset: CameraPreset) => {
    const newPreset: CameraPreset = {
      ...preset,
      id: Date.now().toString(),
      name: `${preset.name} (Copy)`,
      isDefault: false
    };
    const updated = [...presets, newPreset];
    setPresets(updated);
    saveUserPresets(updated);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'Portrait',
      iso: 400,
      aperture: 'f/2.8',
      shutter: '1/125',
      whiteBalance: 'Auto',
      focusMode: 'One Shot',
      driveMode: 'Single',
      meteringMode: 'Evaluative',
      pictureStyle: 'Standard',
      notes: ''
    });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredPresets = selectedCategory === 'All' 
    ? presets 
    : presets.filter(p => p.category === selectedCategory);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">⚙️ Camera Presets</h1>
            <p className="text-gray-400">Save and recall camera settings for different scenarios</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + New Preset
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg ${
                selectedCategory === cat ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-gray-800 rounded-xl p-6 max-w-lg w-full my-8">
              <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit' : 'New'} Preset</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm text-gray-400 mb-1">Preset Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                      placeholder="e.g., Studio Portrait"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {CATEGORIES.filter(c => c !== 'All').map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">ISO</label>
                    <select
                      value={formData.iso}
                      onChange={(e) => setFormData({...formData, iso: parseInt(e.target.value)})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {[100, 200, 400, 800, 1600, 3200, 6400].map(iso => (
                        <option key={iso} value={iso}>{iso}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Aperture</label>
                    <select
                      value={formData.aperture}
                      onChange={(e) => setFormData({...formData, aperture: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {['f/1.4', 'f/1.8', 'f/2', 'f/2.8', 'f/4', 'f/5.6', 'f/8', 'f/11', 'f/16', 'f/22'].map(apt => (
                        <option key={apt} value={apt}>{apt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Shutter Speed</label>
                    <select
                      value={formData.shutter}
                      onChange={(e) => setFormData({...formData, shutter: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {['1/30', '1/60', '1/100', '1/125', '1/160', '1/200', '1/250', '1/500', '1/1000'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">White Balance</label>
                    <select
                      value={formData.whiteBalance}
                      onChange={(e) => setFormData({...formData, whiteBalance: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {WHITE_BALANCES.map(wb => (
                        <option key={wb} value={wb}>{wb}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Focus Mode</label>
                    <select
                      value={formData.focusMode}
                      onChange={(e) => setFormData({...formData, focusMode: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {FOCUS_MODES.map(fm => (
                        <option key={fm} value={fm}>{fm}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Drive Mode</label>
                    <select
                      value={formData.driveMode}
                      onChange={(e) => setFormData({...formData, driveMode: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {DRIVE_MODES.map(dm => (
                        <option key={dm} value={dm}>{dm}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Metering</label>
                    <select
                      value={formData.meteringMode}
                      onChange={(e) => setFormData({...formData, meteringMode: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {METERING_MODES.map(mm => (
                        <option key={mm} value={mm}>{mm}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Picture Style</label>
                    <select
                      value={formData.pictureStyle}
                      onChange={(e) => setFormData({...formData, pictureStyle: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      {PICTURE_STYLES.map(ps => (
                        <option key={ps} value={ps}>{ps}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    rows={2}
                    placeholder="Tips for using this preset..."
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={savePreset} className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium">
                  {editingId ? 'Update' : 'Save'} Preset
                </button>
                <button onClick={resetForm} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Presets Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {filteredPresets.map(preset => (
            <div key={preset.id} className={`bg-gray-800 rounded-xl p-5 ${preset.isDefault ? 'border border-gray-700' : 'border border-blue-800'}`}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold">{preset.name}</h3>
                  <span className="text-xs bg-gray-700 px-2 py-0.5 rounded">{preset.category}</span>
                  {preset.isDefault && <span className="text-xs bg-gray-600 px-2 py-0.5 rounded ml-1">Default</span>}
                </div>
                <div className="flex gap-1">
                  <button onClick={() => duplicatePreset(preset)} className="p-1 hover:bg-gray-700 rounded" title="Duplicate">
                    📋
                  </button>
                  {!preset.isDefault && (
                    <>
                      <button onClick={() => editPreset(preset)} className="p-1 hover:bg-gray-700 rounded" title="Edit">
                        ✏️
                      </button>
                      <button onClick={() => deletePreset(preset.id)} className="p-1 hover:bg-gray-700 rounded" title="Delete">
                        🗑️
                      </button>
                    </>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2 text-sm mb-3">
                <div className="bg-gray-700 rounded p-2 text-center">
                  <p className="text-gray-400 text-xs">ISO</p>
                  <p className="font-mono font-bold">{preset.iso}</p>
                </div>
                <div className="bg-gray-700 rounded p-2 text-center">
                  <p className="text-gray-400 text-xs">Aperture</p>
                  <p className="font-mono font-bold">{preset.aperture}</p>
                </div>
                <div className="bg-gray-700 rounded p-2 text-center">
                  <p className="text-gray-400 text-xs">Shutter</p>
                  <p className="font-mono font-bold">{preset.shutter}</p>
                </div>
              </div>
              
              <div className="text-xs text-gray-400 space-y-1">
                <p>WB: {preset.whiteBalance} • Focus: {preset.focusMode}</p>
                <p>Drive: {preset.driveMode} • Metering: {preset.meteringMode}</p>
                <p>Style: {preset.pictureStyle}</p>
              </div>
              
              {preset.notes && (
                <p className="text-xs text-blue-400 mt-2 italic">{preset.notes}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
