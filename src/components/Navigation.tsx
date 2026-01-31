'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Learn', isDropdown: true, children: [
     { name: 'Camera Basics', path: '/camera-basics' },
     { name: 'Exposure Triangle', path: '/exposure-triangle' },
     { name: 'Lens Guide', path: '/lens-guide' },
     { name: 'Flash Basics', path: '/flash-basics' },
     { name: 'Off-Camera Flash', path: '/off-camera-flash' },
     { name: 'Portrait Lighting', path: '/portrait-lighting' },
  ]},
  { name: 'Genres', isDropdown: true, children: [
     { name: 'Portrait', path: '/headshot-photo' },
     { name: 'Landscape', path: '/landscape-photo' },
     { name: 'Street', path: '/street-photo' },
     { name: 'Wildlife', path: '/wildlife-photo' },
     { name: 'Sports', path: '/sports-photo' },
     { name: 'Macro', path: '/macro-photo' },
     { name: 'Product', path: '/product-photography' },
     { name: 'Flat Lay', path: '/flat-lay' },
     { name: 'Real Estate', path: '/real-estate' },
     { name: 'Newborn', path: '/newborn-photo' },
     { name: 'Pet', path: '/pet-photo' },
     { name: 'Wedding', path: '/wedding-photo' },
  ]},
  { name: 'Creative', isDropdown: true, children: [
     { name: 'Panning', path: '/panning-technique' },
     { name: 'Focus Stacking', path: '/focus-stacking' },
     { name: 'HDR', path: '/hdr-photo' },
     { name: 'Infrared', path: '/infrared-photo' },
     { name: 'Double Exposure', path: '/double-exposure' },
     { name: 'Intentional Blur', path: '/intentional-blur' },
     { name: 'Tilt Shift', path: '/tilt-shift-diy' },
     { name: 'Levitation', path: '/levitation-photo' },
     { name: 'Forced Perspective', path: '/forced-perspective' },
     { name: 'Light Trails', path: '/light-trails' },
  ]},
  { name: 'Analog', isDropdown: true, children: [
     { name: 'Film', path: '/film-photo' },
     { name: 'Medium Format', path: '/medium-format' },
     { name: 'Instant', path: '/instant-photo' },
     { name: 'Pinhole', path: '/pinhole-photo' },
     { name: 'Cyanotype', path: '/cyanotype' },
     { name: 'Scanography', path: '/scan-photo' },
  ]},
  { name: 'Post', isDropdown: true, children: [
     { name: 'Lightroom', path: '/post-processing/lightroom-basics' },
     { name: 'Compositing', path: '/post-processing/photoshop-compositing' },
     { name: 'Color Theory', path: '/post-processing/color-theory' },
     { name: 'Tethering', path: '/post-processing/tethering' },
     { name: 'Print Sizes', path: '/print-sizes' },
     { name: 'Monitor Calibration', path: '/monitor-calibration' },
  ]},
  { name: 'Studio', isDropdown: true, children: [
     { name: 'V-Flats', path: '/studio-diy/v-flats' },
     { name: 'Backdrops', path: '/studio-diy/backdrops' },
     { name: 'Product Table', path: '/studio-diy/product-table' },
  ]},
  { name: 'Business', isDropdown: true, children: [
      { name: 'Pricing', path: '/pricing-strategy' },
      { name: 'Onboarding', path: '/client-onboarding' },
      { name: 'Model Release', path: '/model-release' },
      { name: 'Copyright', path: '/copyright-law' },
      { name: 'Case Studies', path: '/case-study' },
      { name: 'Testimonials', path: '/testimonials' },
  ]}
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-slate-900 border-b border-slate-700 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-white flex-shrink-0">
            📸 Home Studio
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-6">
            <Link 
                href="/" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${pathname === '/' ? 'bg-slate-800 text-white' : 'text-gray-300 hover:text-white'}`}
            >
                Home
            </Link>
            
            {navItems.filter(item => item.isDropdown).map((item) => (
                <div 
                    key={item.name} 
                    className="relative group"
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                >
                    <button className="text-gray-300 group-hover:text-white px-3 py-2 text-sm font-medium flex items-center">
                        {item.name} <span className="ml-1 text-xs">▾</span>
                    </button>
                    {/* Dropdown */}
                    <div className="absolute left-0 mt-0 w-48 bg-slate-800 rounded-md shadow-lg py-1 hidden group-hover:block border border-slate-700">
                        {item.children?.map(subItem => (
                            <Link
                                key={subItem.path}
                                href={subItem.path}
                                className={`block px-4 py-2 text-sm hover:bg-slate-700 ${pathname === subItem.path ? 'bg-slate-700/50 text-white' : 'text-gray-300'}`}
                            >
                                {subItem.name}
                            </Link>
                        ))}
                    </div>
                </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              <span className="sr-only">Menu</span>
              {!isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-slate-800 border-b border-slate-700 max-h-[80vh] overflow-y-auto">
          <div className="px-2 pt-2 pb-3 space-y-1">
             <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-white bg-slate-700 rounded-md">Home</Link>
             
             {navItems.filter(item => item.isDropdown).map((item) => (
                <div key={item.name} className="border-t border-slate-700 pt-2 mt-2">
                    <p className="px-3 text-xs text-gray-500 uppercase font-bold">{item.name}</p>
                    {item.children?.map(subItem => (
                        <Link
                            key={subItem.path}
                            href={subItem.path}
                            onClick={() => setIsOpen(false)}
                            className={`block px-3 py-2 text-sm rounded-md ${pathname === subItem.path ? 'text-white font-bold' : 'text-gray-300'}`}
                        >
                            {subItem.name}
                        </Link>
                    ))}
                </div>
             ))}
          </div>
        </div>
      )}
    </nav>
  );
}
