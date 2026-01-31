'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface SessionNote {
  id: string;
  date: string;
  title: string;
  shootType: string;
  worked: string;
  improve: string;
  settings: string;
  rating: number;
}

const SHOOT_TYPES = ['Portrait', 'Product', 'Self-Portrait', 'Headshot', 'Creative', 'Other'];

export default function NotesPage() {
  const [notes, setNotes] = useState<SessionNote[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  
  const [formData, setFormData] = useState({
    title: '',
    shootType: 'Portrait',
    worked: '',
    improve: '',
    settings: '',
    rating: 3
  });

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-session-notes');
    if (saved) {
      setNotes(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-session-notes', JSON.stringify(notes));
  }, [notes]);

  const resetForm = () => {
    setFormData({
      title: '',
      shootType: 'Portrait',
      worked: '',
      improve: '',
      settings: '',
      rating: 3
    });
    setEditingId(null);
    setShowForm(false);
  };

  const saveNote = () => {
    if (!formData.title.trim()) return;

    if (editingId) {
      setNotes(notes.map(note => 
        note.id === editingId 
          ? { ...note, ...formData }
          : note
      ));
    } else {
      const newNote: SessionNote = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        ...formData
      };
      setNotes([newNote, ...notes]);
    }
    resetForm();
  };

  const editNote = (note: SessionNote) => {
    setFormData({
      title: note.title,
      shootType: note.shootType,
      worked: note.worked,
      improve: note.improve,
      settings: note.settings,
      rating: note.rating
    });
    setEditingId(note.id);
    setShowForm(true);
  };

  const deleteNote = (id: string) => {
    if (confirm('Delete this session note?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  };

  const filteredNotes = filter === 'all' 
    ? notes 
    : notes.filter(note => note.shootType === filter);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">📝 Session Notes</h1>
            <p className="text-gray-400">Log what worked and what to improve</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + New Note
          </button>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full text-sm ${
              filter === 'all' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            All ({notes.length})
          </button>
          {SHOOT_TYPES.map(type => {
            const count = notes.filter(n => n.shootType === type).length;
            if (count === 0) return null;
            return (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-3 py-1 rounded-full text-sm ${
                  filter === type ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {type} ({count})
              </button>
            );
          })}
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-semibold mb-4">
                {editingId ? 'Edit Session Note' : 'New Session Note'}
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Session Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="e.g., LinkedIn Headshots Round 2"
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Shoot Type</label>
                  <select
                    value={formData.shootType}
                    onChange={(e) => setFormData({...formData, shootType: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  >
                    {SHOOT_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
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
                  <label className="block text-sm text-gray-400 mb-1">What Worked Well ✅</label>
                  <textarea
                    value={formData.worked}
                    onChange={(e) => setFormData({...formData, worked: e.target.value})}
                    placeholder="List what went well..."
                    rows={3}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">What to Improve 🔧</label>
                  <textarea
                    value={formData.improve}
                    onChange={(e) => setFormData({...formData, improve: e.target.value})}
                    placeholder="What would you do differently..."
                    rows={3}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Camera Settings Used 📷</label>
                  <textarea
                    value={formData.settings}
                    onChange={(e) => setFormData({...formData, settings: e.target.value})}
                    placeholder="ISO, aperture, shutter speed, lens, etc."
                    rows={2}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={saveNote}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium"
                >
                  {editingId ? 'Update Note' : 'Save Note'}
                </button>
                <button
                  onClick={resetForm}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notes List */}
        {filteredNotes.length === 0 ? (
          <div className="bg-gray-800 rounded-xl p-8 text-center">
            <p className="text-gray-400 text-lg">No session notes yet</p>
            <p className="text-gray-500 mt-2">Click &quot;+ New Note&quot; after each shoot to track your progress</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotes.map(note => (
              <div key={note.id} className="bg-gray-800 rounded-xl p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold">{note.title}</h3>
                    <div className="flex gap-3 text-sm text-gray-400 mt-1">
                      <span>{note.date}</span>
                      <span className="bg-gray-700 px-2 py-0.5 rounded">{note.shootType}</span>
                      <span className="text-yellow-400">{'★'.repeat(note.rating)}{'☆'.repeat(5-note.rating)}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => editNote(note)}
                      className="text-gray-400 hover:text-white"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="text-gray-400 hover:text-red-400"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                {note.worked && (
                  <div className="mb-3">
                    <p className="text-sm text-green-400 font-medium mb-1">✅ What Worked</p>
                    <p className="text-gray-300 text-sm whitespace-pre-wrap">{note.worked}</p>
                  </div>
                )}

                {note.improve && (
                  <div className="mb-3">
                    <p className="text-sm text-orange-400 font-medium mb-1">🔧 To Improve</p>
                    <p className="text-gray-300 text-sm whitespace-pre-wrap">{note.improve}</p>
                  </div>
                )}

                {note.settings && (
                  <div>
                    <p className="text-sm text-blue-400 font-medium mb-1">📷 Settings</p>
                    <p className="text-gray-400 text-sm font-mono">{note.settings}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
