'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function AccessoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState('essential');

  const categories = [
    { id: 'essential', name: 'Essential', icon: '⭐' },
    { id: 'lighting', name: 'Lighting', icon: '💡' },
    { id: 'support', name: 'Support', icon: '🔧' },
    { id: 'storage', name: 'Storage', icon: '💾' },
    { id: 'protection', name: 'Protection', icon: '🛡️' },
    { id: 'creative', name: 'Creative', icon: '✨' },
  ];

  const accessories = {
    essential: [
      {
        name: 'Extra Batteries (LP-E8)',
        price: '$15-40',
        priority: 'Must Have',
        note: 'Canon 550D uses LP-E8. Get 2-3 spares minimum.',
        recommendation: 'Wasabi Power or genuine Canon',
        why: 'Dead battery = no photos. Always have backups charged.'
      },
      {
        name: 'Memory Cards (SD)',
        price: '$15-50',
        priority: 'Must Have',
        note: '550D uses SD/SDHC. 32GB Class 10 recommended.',
        recommendation: 'SanDisk Extreme Pro, Lexar Professional',
        why: 'Fast cards prevent buffer issues during burst shooting.'
      },
      {
        name: 'Camera Bag',
        price: '$30-150',
        priority: 'Must Have',
        note: 'Protect your gear. Size depends on kit.',
        recommendation: 'Lowepro, Peak Design, Think Tank',
        why: 'Protection from bumps, weather, and dust.'
      },
      {
        name: 'Lens Cleaning Kit',
        price: '$10-30',
        priority: 'Must Have',
        note: 'Blower, microfiber cloth, lens pen, cleaning solution',
        recommendation: 'Altura Photo kit, Zeiss wipes',
        why: 'Dirty lens = soft images. Clean regularly.'
      },
      {
        name: 'UV/Clear Filter',
        price: '$15-50',
        priority: 'Recommended',
        note: 'Protects front element. Get for each lens.',
        recommendation: 'Hoya, B+W, Tiffen',
        why: 'Cheaper to replace filter than repair lens.'
      }
    ],
    lighting: [
      {
        name: 'External Flash (Speedlight)',
        price: '$100-500',
        priority: 'Highly Recommended',
        note: 'TTL compatible flash for Canon',
        recommendation: 'Yongnuo YN568EX, Godox TT685C, Canon 430EX III',
        why: 'Pop-up flash is weak and unflattering. Speedlight is game-changer.'
      },
      {
        name: '5-in-1 Reflector',
        price: '$20-50',
        priority: 'Must Have',
        note: '32-43" size is versatile. Gold/Silver/White/Black/Diffuser',
        recommendation: 'Neewer, Selens',
        why: 'Essential for portraits. Controls light for $20.'
      },
      {
        name: 'Continuous LED Light',
        price: '$30-200',
        priority: 'Recommended',
        note: 'What you see is what you get lighting',
        recommendation: 'Neewer 660, Aputure MC',
        why: 'Great for video, product, and learning light.'
      },
      {
        name: 'Light Stand',
        price: '$20-50',
        priority: 'Recommended',
        note: '7-8 feet height. Get sturdy ones.',
        recommendation: 'Neewer, Impact',
        why: 'Position lights, reflectors, and modifiers.'
      },
      {
        name: 'Softbox/Umbrella',
        price: '$25-100',
        priority: 'Recommended',
        note: 'Softens harsh light. 24-32" good starting size.',
        recommendation: 'Neewer softbox, Westcott umbrella',
        why: 'Soft light is flattering light.'
      },
      {
        name: 'Flash Triggers',
        price: '$30-150',
        priority: 'Optional',
        note: 'Wireless triggers for off-camera flash',
        recommendation: 'Yongnuo RF-603, Godox X2T',
        why: 'Off-camera flash opens creative possibilities.'
      }
    ],
    support: [
      {
        name: 'Tripod',
        price: '$50-300',
        priority: 'Must Have',
        note: 'Get one that supports your heaviest lens + camera weight',
        recommendation: 'Manfrotto, Benro, Peak Design Travel',
        why: 'Sharp images in low light, long exposures, video.'
      },
      {
        name: 'Remote Shutter Release',
        price: '$10-30',
        priority: 'Recommended',
        note: 'Wired or wireless for 550D',
        recommendation: 'Canon RC-6, Neewer wired',
        why: 'Prevents camera shake. Essential for long exposures.'
      },
      {
        name: 'Monopod',
        price: '$30-100',
        priority: 'Optional',
        note: 'Good for events, sports, video',
        recommendation: 'Manfrotto, Sirui',
        why: 'More mobile than tripod, steadier than handheld.'
      },
      {
        name: 'Gorilla Pod',
        price: '$30-70',
        priority: 'Optional',
        note: 'Flexible mini tripod. 3K or 5K for DSLR.',
        recommendation: 'Joby GorillaPod',
        why: 'Mount camera anywhere. Great for travel and vlogging.'
      },
      {
        name: 'Camera Strap',
        price: '$20-80',
        priority: 'Recommended',
        note: 'Upgrade from default neck strap',
        recommendation: 'Peak Design Slide, BlackRapid',
        why: 'Comfort for long shoots, quick access.'
      }
    ],
    storage: [
      {
        name: 'Card Reader',
        price: '$15-40',
        priority: 'Must Have',
        note: 'USB 3.0 for fast transfers',
        recommendation: 'SanDisk Extreme Pro, Anker',
        why: 'Much faster than camera USB transfer.'
      },
      {
        name: 'External Hard Drive',
        price: '$60-150',
        priority: 'Must Have',
        note: '2TB+ for photo storage. Consider SSD for speed.',
        recommendation: 'WD My Passport, Samsung T7',
        why: 'Backup your photos! Drives fail, photos are precious.'
      },
      {
        name: 'Memory Card Case',
        price: '$5-15',
        priority: 'Recommended',
        note: 'Organize and protect your cards',
        recommendation: 'Pelican, Ruggard',
        why: 'Prevents loss, organized workflow.'
      },
      {
        name: 'Cloud Storage',
        price: '$10-20/month',
        priority: 'Recommended',
        note: 'Off-site backup for peace of mind',
        recommendation: 'Backblaze, Google One, iCloud',
        why: '3-2-1 backup rule: 3 copies, 2 media types, 1 off-site.'
      }
    ],
    protection: [
      {
        name: 'Rain Cover',
        price: '$15-50',
        priority: 'Recommended',
        note: 'Protect camera in wet conditions',
        recommendation: 'Think Tank, Peak Design shell',
        why: '550D is not weather sealed. Rain can damage it.'
      },
      {
        name: 'Lens Caps',
        price: '$5-15',
        priority: 'Recommended',
        note: 'Spares for front and rear caps',
        recommendation: 'Generic or brand-name',
        why: 'Caps get lost. Always have extras.'
      },
      {
        name: 'Silica Gel Packs',
        price: '$10-20',
        priority: 'Recommended',
        note: 'Keep in camera bag to absorb moisture',
        recommendation: 'Rechargeable silica gel',
        why: 'Prevents fungus growth on lenses.'
      },
      {
        name: 'Sensor Cleaning Kit',
        price: '$20-40',
        priority: 'Optional',
        note: 'For advanced users. Includes swabs and solution.',
        recommendation: 'Altura Photo, VisibleDust',
        why: 'DIY sensor cleaning. Or pay for professional cleaning.'
      },
      {
        name: 'Insurance',
        price: 'Varies',
        priority: 'Recommended',
        note: 'Protect against theft, damage, accidents',
        recommendation: 'TCP, Hill & Usher, homeowner rider',
        why: 'Peace of mind. Worth it for expensive gear.'
      }
    ],
    creative: [
      {
        name: 'ND Filter',
        price: '$30-150',
        priority: 'Optional',
        note: 'Variable ND or fixed (ND8, ND64, ND1000)',
        recommendation: 'K&F Concept, PolarPro, Hoya',
        why: 'Long exposures in daylight, shallow DOF in bright sun.'
      },
      {
        name: 'Polarizing Filter',
        price: '$30-100',
        priority: 'Recommended',
        note: 'Circular polarizer (CPL) for your lens sizes',
        recommendation: 'Hoya, B+W, Tiffen',
        why: 'Reduces reflections, enhances sky and colors.'
      },
      {
        name: 'Color Gels',
        price: '$10-30',
        priority: 'Optional',
        note: 'For creative lighting effects',
        recommendation: 'Rosco, Neewer gel pack',
        why: 'Add color to flash, creative portraits.'
      },
      {
        name: 'Prism/Crystal Ball',
        price: '$10-30',
        priority: 'Fun Extra',
        note: 'Creative effects and reflections',
        recommendation: 'Glass prism, Lensball',
        why: 'Unique in-camera effects for creative photography.'
      },
      {
        name: 'Extension Tubes',
        price: '$30-100',
        priority: 'Optional',
        note: 'Macro capability for any lens',
        recommendation: 'Kenko, Meike (with AF)',
        why: 'Cheaper than macro lens for close-up work.'
      }
    ]
  };

  const currentAccessories = accessories[selectedCategory as keyof typeof accessories] || [];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Accessories Guide</h1>
        <p className="text-gray-400 mb-8">Essential and recommended accessories for your Canon 550D</p>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? 'bg-yellow-600'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Accessories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentAccessories.map((item, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <span className={`px-2 py-1 rounded text-xs ${
                  item.priority === 'Must Have' ? 'bg-red-600' :
                  item.priority === 'Highly Recommended' ? 'bg-orange-600' :
                  item.priority === 'Recommended' ? 'bg-yellow-600' :
                  item.priority === 'Fun Extra' ? 'bg-purple-600' :
                  'bg-gray-600'
                }`}>
                  {item.priority}
                </span>
              </div>
              
              <div className="text-2xl font-bold text-green-400 mb-3">
                {item.price}
              </div>
              
              <p className="text-sm text-gray-300 mb-3">{item.note}</p>
              
              <div className="bg-gray-700 rounded p-3 mb-3">
                <div className="text-xs text-gray-400 mb-1">Recommended:</div>
                <div className="text-sm text-yellow-400">{item.recommendation}</div>
              </div>
              
              <div className="text-sm text-gray-400">
                <span className="text-blue-400">Why: </span>{item.why}
              </div>
            </div>
          ))}
        </div>

        {/* Starter Kit */}
        <div className="mt-8 bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">🎒 Recommended Starter Kit (~$200-300)</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-800/50 rounded p-4">
              <div className="text-2xl mb-2">🔋</div>
              <h3 className="font-semibold">2x LP-E8 Batteries</h3>
              <p className="text-sm text-gray-400">~$30</p>
            </div>
            <div className="bg-gray-800/50 rounded p-4">
              <div className="text-2xl mb-2">💾</div>
              <h3 className="font-semibold">2x 32GB SD Cards</h3>
              <p className="text-sm text-gray-400">~$30</p>
            </div>
            <div className="bg-gray-800/50 rounded p-4">
              <div className="text-2xl mb-2">🎒</div>
              <h3 className="font-semibold">Camera Bag</h3>
              <p className="text-sm text-gray-400">~$50</p>
            </div>
            <div className="bg-gray-800/50 rounded p-4">
              <div className="text-2xl mb-2">🧹</div>
              <h3 className="font-semibold">Cleaning Kit</h3>
              <p className="text-sm text-gray-400">~$15</p>
            </div>
            <div className="bg-gray-800/50 rounded p-4">
              <div className="text-2xl mb-2">📸</div>
              <h3 className="font-semibold">Tripod</h3>
              <p className="text-sm text-gray-400">~$60</p>
            </div>
            <div className="bg-gray-800/50 rounded p-4">
              <div className="text-2xl mb-2">💡</div>
              <h3 className="font-semibold">5-in-1 Reflector</h3>
              <p className="text-sm text-gray-400">~$25</p>
            </div>
            <div className="bg-gray-800/50 rounded p-4">
              <div className="text-2xl mb-2">💿</div>
              <h3 className="font-semibold">Card Reader</h3>
              <p className="text-sm text-gray-400">~$20</p>
            </div>
            <div className="bg-gray-800/50 rounded p-4">
              <div className="text-2xl mb-2">📱</div>
              <h3 className="font-semibold">Remote Release</h3>
              <p className="text-sm text-gray-400">~$15</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
