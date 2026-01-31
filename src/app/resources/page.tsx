'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  type: 'youtube' | 'website' | 'forum' | 'course' | 'tool';
  category: 'lighting' | 'posing' | 'editing' | 'business' | 'gear' | 'general';
  free: boolean;
}

const RESOURCES: Resource[] = [
  // YouTube Channels
  { id: '1', title: 'Peter McKinnon', description: 'Cinematic photography and editing tutorials', url: 'https://youtube.com/@PeterMcKinnon', type: 'youtube', category: 'general', free: true },
  { id: '2', title: 'Mango Street', description: 'Portrait photography, lighting, and business tips', url: 'https://youtube.com/@MangoStreet', type: 'youtube', category: 'lighting', free: true },
  { id: '3', title: 'Jessica Kobeissi', description: 'Portrait photography challenges and tutorials', url: 'https://youtube.com/@JessicaKobeissi', type: 'youtube', category: 'posing', free: true },
  { id: '4', title: 'Adorama TV', description: 'Gear reviews and technique tutorials', url: 'https://youtube.com/@AdoramaTV', type: 'youtube', category: 'gear', free: true },
  { id: '5', title: 'Phlearn', description: 'Photoshop and Lightroom editing tutorials', url: 'https://youtube.com/@phaboratory', type: 'youtube', category: 'editing', free: true },
  { id: '6', title: 'Daniel Norton', description: 'Studio lighting masterclass content', url: 'https://youtube.com/@DanielNortonPhotographer', type: 'youtube', category: 'lighting', free: true },
  { id: '7', title: 'Tony & Chelsea Northrup', description: 'Gear reviews and photography education', url: 'https://youtube.com/@TonyAndChelsea', type: 'youtube', category: 'gear', free: true },
  { id: '8', title: 'Jamie Windsor', description: 'Thoughtful photography philosophy and technique', url: 'https://youtube.com/@JamieWindsor', type: 'youtube', category: 'general', free: true },
  
  // Websites
  { id: '9', title: 'DPReview', description: 'Camera and lens reviews, sample images', url: 'https://www.dpreview.com', type: 'website', category: 'gear', free: true },
  { id: '10', title: 'PetaPixel', description: 'Photography news and tutorials', url: 'https://petapixel.com', type: 'website', category: 'general', free: true },
  { id: '11', title: 'Fstoppers', description: 'Photography tutorials and community', url: 'https://fstoppers.com', type: 'website', category: 'general', free: true },
  { id: '12', title: 'SLR Lounge', description: 'Lighting diagrams and presets', url: 'https://www.slrlounge.com', type: 'website', category: 'lighting', free: true },
  { id: '13', title: 'Digital Photography School', description: 'Beginner-friendly tutorials', url: 'https://digital-photography-school.com', type: 'website', category: 'general', free: true },
  
  // Forums
  { id: '14', title: 'r/photography', description: 'Reddit photography community', url: 'https://reddit.com/r/photography', type: 'forum', category: 'general', free: true },
  { id: '15', title: 'r/photocritique', description: 'Get feedback on your photos', url: 'https://reddit.com/r/photocritique', type: 'forum', category: 'general', free: true },
  { id: '16', title: 'Fred Miranda Forums', description: 'Professional photography community', url: 'https://www.fredmiranda.com/forum', type: 'forum', category: 'general', free: true },
  { id: '17', title: 'Canon Rumors Forum', description: 'Canon-specific community', url: 'https://www.canonrumors.com/forum', type: 'forum', category: 'gear', free: true },
  
  // Tools
  { id: '18', title: 'Photopills', description: 'Sun position and planning app', url: 'https://www.photopills.com', type: 'tool', category: 'general', free: false },
  { id: '19', title: 'PIXLS.US', description: 'Open source photography tools', url: 'https://pixls.us', type: 'tool', category: 'editing', free: true },
  { id: '20', title: 'Exposure Calculator', description: 'ND filter and exposure calculations', url: 'https://www.pointsinfocus.com/tools/depth-of-field-and-equivalent-lens-calculator/', type: 'tool', category: 'general', free: true },
  { id: '21', title: 'DOF Calculator', description: 'Depth of field calculator', url: 'https://www.dofmaster.com/dofjs.html', type: 'tool', category: 'general', free: true },
  
  // Courses
  { id: '22', title: 'CreativeLive', description: 'Photography courses from pros', url: 'https://www.creativelive.com/photography', type: 'course', category: 'general', free: false },
  { id: '23', title: 'Skillshare Photography', description: 'Creative photography classes', url: 'https://www.skillshare.com/browse/photography', type: 'course', category: 'general', free: false },
  { id: '24', title: 'LinkedIn Learning', description: 'Professional photography courses', url: 'https://www.linkedin.com/learning/topics/photography', type: 'course', category: 'business', free: false },
  
  // Canon 550D Specific
  { id: '25', title: 'Canon 550D Manual (PDF)', description: 'Official camera manual', url: 'https://gdlp01.c-wss.com/gds/0/0300004730/02/eosrt2i-eos550d-im2-c-en.pdf', type: 'website', category: 'gear', free: true },
  { id: '26', title: 'Magic Lantern', description: 'Custom firmware for extended features', url: 'https://magiclantern.fm', type: 'tool', category: 'gear', free: true },
];

const TYPES = [
  { id: 'all', label: 'All', emoji: '📚' },
  { id: 'youtube', label: 'YouTube', emoji: '📺' },
  { id: 'website', label: 'Websites', emoji: '🌐' },
  { id: 'forum', label: 'Forums', emoji: '💬' },
  { id: 'course', label: 'Courses', emoji: '🎓' },
  { id: 'tool', label: 'Tools', emoji: '🛠️' },
];

const CATEGORIES = [
  { id: 'all', label: 'All Topics' },
  { id: 'lighting', label: 'Lighting' },
  { id: 'posing', label: 'Posing' },
  { id: 'editing', label: 'Editing' },
  { id: 'gear', label: 'Gear' },
  { id: 'business', label: 'Business' },
  { id: 'general', label: 'General' },
];

export default function ResourcesPage() {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFreeOnly, setShowFreeOnly] = useState(false);

  const filteredResources = RESOURCES.filter(r => {
    if (selectedType !== 'all' && r.type !== selectedType) return false;
    if (selectedCategory !== 'all' && r.category !== selectedCategory) return false;
    if (showFreeOnly && !r.free) return false;
    return true;
  });

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      youtube: '📺',
      website: '🌐',
      forum: '💬',
      course: '🎓',
      tool: '🛠️',
    };
    return icons[type] || '📄';
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">🔗 Learning Resources</h1>
        <p className="text-gray-400 mb-8">Curated tutorials, channels, and tools for photographers</p>

        {/* Filters */}
        <div className="bg-gray-800 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex gap-2 flex-wrap">
              {TYPES.map(type => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`px-3 py-1 rounded-full text-sm ${
                    selectedType === type.id ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  {type.emoji} {type.label}
                </button>
              ))}
            </div>
            <div className="h-6 w-px bg-gray-600 hidden md:block" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-700 rounded-lg px-3 py-1 text-sm"
            >
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={showFreeOnly}
                onChange={(e) => setShowFreeOnly(e.target.checked)}
                className="rounded"
              />
              Free only
            </label>
          </div>
        </div>

        {/* Results count */}
        <p className="text-gray-400 text-sm mb-4">{filteredResources.length} resources found</p>

        {/* Resources Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {filteredResources.map(resource => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 rounded-xl p-4 hover:bg-gray-750 transition-colors block"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{getTypeIcon(resource.type)}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{resource.title}</h3>
                    {!resource.free && (
                      <span className="text-xs bg-yellow-600 px-2 py-0.5 rounded">Paid</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{resource.description}</p>
                  <div className="flex gap-2">
                    <span className="text-xs bg-gray-700 px-2 py-0.5 rounded">{resource.category}</span>
                    <span className="text-xs text-blue-400">↗ Open</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Canon 550D Section */}
        <div className="mt-8 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">📷 Canon 550D Specific</h2>
          <p className="text-gray-400 text-sm mb-4">
            Resources specifically useful for your Canon EOS 550D (Rebel T2i)
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            <a href="https://gdlp01.c-wss.com/gds/0/0300004730/02/eosrt2i-eos550d-im2-c-en.pdf" target="_blank" rel="noopener noreferrer" className="bg-gray-700 rounded-lg p-3 hover:bg-gray-600 transition">
              <p className="font-medium">📖 Official Manual (PDF)</p>
              <p className="text-sm text-gray-400">Complete camera documentation</p>
            </a>
            <a href="https://magiclantern.fm" target="_blank" rel="noopener noreferrer" className="bg-gray-700 rounded-lg p-3 hover:bg-gray-600 transition">
              <p className="font-medium">✨ Magic Lantern</p>
              <p className="text-sm text-gray-400">Custom firmware for extended features</p>
            </a>
            <a href="https://www.dpreview.com/reviews/canoneos550d" target="_blank" rel="noopener noreferrer" className="bg-gray-700 rounded-lg p-3 hover:bg-gray-600 transition">
              <p className="font-medium">📊 DPReview: 550D Review</p>
              <p className="text-sm text-gray-400">In-depth review with sample images</p>
            </a>
            <a href="https://www.the-digital-picture.com/Reviews/Canon-EOS-Rebel-T2i-550D-Digital-SLR-Camera-Review.aspx" target="_blank" rel="noopener noreferrer" className="bg-gray-700 rounded-lg p-3 hover:bg-gray-600 transition">
              <p className="font-medium">🔍 The Digital Picture Review</p>
              <p className="text-sm text-gray-400">Technical analysis and comparisons</p>
            </a>
          </div>
        </div>

        {/* Recommended Path */}
        <div className="mt-6 bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">🎯 Recommended Learning Path</h2>
          <ol className="space-y-3 text-sm">
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">1</span>
              <div>
                <p className="font-medium">Master Your Camera</p>
                <p className="text-gray-400">Read the Canon 550D manual, learn all buttons/menus</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">2</span>
              <div>
                <p className="font-medium">Learn Exposure Triangle</p>
                <p className="text-gray-400">ISO, aperture, shutter speed relationship</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">3</span>
              <div>
                <p className="font-medium">Study Light</p>
                <p className="text-gray-400">Natural light first, then artificial</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">4</span>
              <div>
                <p className="font-medium">Practice Composition</p>
                <p className="text-gray-400">Rule of thirds, leading lines, framing</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">5</span>
              <div>
                <p className="font-medium">Learn Post-Processing</p>
                <p className="text-gray-400">Lightroom basics, then Photoshop</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </main>
  );
}
