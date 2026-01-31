'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface PortfolioImage {
  id: string;
  title: string;
  category: string;
  description: string;
  settings: string;
  date: string;
  featured: boolean;
}

interface PortfolioSection {
  id: string;
  name: string;
  description: string;
  images: PortfolioImage[];
}

export default function PortfolioPage() {
  const [sections, setSections] = useState<PortfolioSection[]>([]);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [editingImage, setEditingImage] = useState<PortfolioImage | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-portfolio');
    if (saved) {
      setSections(JSON.parse(saved));
    } else {
      setSections([
        { id: '1', name: 'Portraits', description: 'Portrait photography work', images: [] },
        { id: '2', name: 'Products', description: 'Product and commercial shots', images: [] },
        { id: '3', name: 'Events', description: 'Event coverage', images: [] },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-portfolio', JSON.stringify(sections));
  }, [sections]);

  const addSection = () => {
    const newSection: PortfolioSection = {
      id: Date.now().toString(),
      name: 'New Section',
      description: '',
      images: []
    };
    setSections([...sections, newSection]);
    setActiveSection(newSection.id);
  };

  const updateSection = (id: string, updates: Partial<PortfolioSection>) => {
    setSections(sections.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteSection = (id: string) => {
    if (confirm('Delete this section and all its images?')) {
      setSections(sections.filter(s => s.id !== id));
      if (activeSection === id) setActiveSection(null);
    }
  };

  const addImage = (sectionId: string) => {
    const newImage: PortfolioImage = {
      id: Date.now().toString(),
      title: 'Untitled',
      category: '',
      description: '',
      settings: '',
      date: new Date().toISOString().split('T')[0],
      featured: false
    };
    setSections(sections.map(s => 
      s.id === sectionId 
        ? { ...s, images: [...s.images, newImage] }
        : s
    ));
    setEditingImage(newImage);
  };

  const updateImage = (sectionId: string, imageId: string, updates: Partial<PortfolioImage>) => {
    setSections(sections.map(s => 
      s.id === sectionId 
        ? { ...s, images: s.images.map(img => img.id === imageId ? { ...img, ...updates } : img) }
        : s
    ));
  };

  const deleteImage = (sectionId: string, imageId: string) => {
    setSections(sections.map(s => 
      s.id === sectionId 
        ? { ...s, images: s.images.filter(img => img.id !== imageId) }
        : s
    ));
  };

  const currentSection = sections.find(s => s.id === activeSection);
  const totalImages = sections.reduce((sum, s) => sum + s.images.length, 0);
  const featuredImages = sections.reduce((sum, s) => sum + s.images.filter(i => i.featured).length, 0);

  const portfolioTips = [
    { title: 'Quality over Quantity', tip: '15-20 strong images beat 50 mediocre ones' },
    { title: 'Tell a Story', tip: 'Arrange images to flow and connect' },
    { title: 'Show Range', tip: 'Include variety but stay cohesive' },
    { title: 'Best Work Only', tip: 'If in doubt, leave it out' },
    { title: 'Update Regularly', tip: 'Keep it fresh with recent work' },
    { title: 'Know Your Audience', tip: 'Tailor to clients you want to attract' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold">Portfolio Builder</h1>
            <p className="text-gray-400">Organize and curate your best work</p>
          </div>
          <button
            onClick={addSection}
            className="bg-yellow-600 hover:bg-yellow-500 px-4 py-2 rounded-lg"
          >
            + Add Section
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-yellow-400">{sections.length}</div>
            <div className="text-sm text-gray-400">Sections</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-400">{totalImages}</div>
            <div className="text-sm text-gray-400">Total Images</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-green-400">{featuredImages}</div>
            <div className="text-sm text-gray-400">Featured</div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Section List */}
          <div className="space-y-3">
            <h2 className="font-bold text-lg mb-3">Sections</h2>
            {sections.map(section => (
              <div
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`bg-gray-800 rounded-lg p-4 cursor-pointer transition-all ${
                  activeSection === section.id ? 'ring-2 ring-yellow-400' : 'hover:bg-gray-750'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold">{section.name}</h3>
                    <p className="text-sm text-gray-400">{section.images.length} images</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteSection(section.id); }}
                    className="text-red-400 hover:text-red-300 p-1"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
            {sections.length === 0 && (
              <div className="bg-gray-800 rounded-lg p-8 text-center">
                <p className="text-gray-400">No sections yet</p>
              </div>
            )}
          </div>

          {/* Section Detail */}
          <div className="md:col-span-2">
            {currentSection ? (
              <div className="bg-gray-800 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <input
                    type="text"
                    value={currentSection.name}
                    onChange={(e) => updateSection(currentSection.id, { name: e.target.value })}
                    className="text-2xl font-bold bg-transparent border-b border-gray-600"
                  />
                  <button
                    onClick={() => addImage(currentSection.id)}
                    className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded text-sm"
                  >
                    + Add Image
                  </button>
                </div>
                
                <textarea
                  value={currentSection.description}
                  onChange={(e) => updateSection(currentSection.id, { description: e.target.value })}
                  placeholder="Section description..."
                  className="w-full bg-gray-700 rounded p-2 mb-4 text-sm"
                  rows={2}
                />

                {/* Images Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {currentSection.images.map(image => (
                    <div 
                      key={image.id} 
                      className={`bg-gray-700 rounded-lg p-3 relative ${
                        image.featured ? 'ring-2 ring-yellow-400' : ''
                      }`}
                    >
                      <div className="aspect-square bg-gray-600 rounded mb-2 flex items-center justify-center text-4xl">
                        🖼️
                      </div>
                      <input
                        type="text"
                        value={image.title}
                        onChange={(e) => updateImage(currentSection.id, image.id, { title: e.target.value })}
                        className="w-full bg-transparent text-sm font-semibold mb-1"
                        placeholder="Image title"
                      />
                      <input
                        type="text"
                        value={image.settings}
                        onChange={(e) => updateImage(currentSection.id, image.id, { settings: e.target.value })}
                        className="w-full bg-transparent text-xs text-gray-400"
                        placeholder="f/2.8 1/125 ISO 400"
                      />
                      <div className="flex justify-between mt-2">
                        <button
                          onClick={() => updateImage(currentSection.id, image.id, { featured: !image.featured })}
                          className={`text-xs px-2 py-1 rounded ${
                            image.featured ? 'bg-yellow-600' : 'bg-gray-600'
                          }`}
                        >
                          {image.featured ? '⭐ Featured' : '☆ Feature'}
                        </button>
                        <button
                          onClick={() => deleteImage(currentSection.id, image.id)}
                          className="text-red-400 text-sm"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                  {currentSection.images.length === 0 && (
                    <div className="col-span-3 text-center py-8 text-gray-500">
                      No images in this section yet
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-gray-800 rounded-lg p-12 text-center">
                <div className="text-6xl mb-4">📸</div>
                <h2 className="text-xl font-bold mb-2">Select a Section</h2>
                <p className="text-gray-400">Choose a section to manage images</p>
              </div>
            )}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-8 bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">💡 Portfolio Tips</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {portfolioTips.map((item, idx) => (
              <div key={idx} className="bg-gray-800/50 rounded p-4">
                <h3 className="font-semibold text-yellow-400">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
