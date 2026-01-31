import { Camera, Lens, Accessory } from '@/types';

// Canon 550D (Canon EOS Rebel T2i) Specifications
export const CANON_550D: Camera = {
  model: 'Canon EOS 550D (T2i)',
  megapixels: 18,
  sensor: 'APS-C CMOS',
  isoRange: '100-6400 (expandable to 12800)',
  shutterSpeed: '1/4000 - 30 seconds',
  maxAperture: 'Depends on lens',
  weight: 740, // grams with battery and card
  features: [
    'Full HD video recording',
    'Live View mode',
    'Articulating screen for creative angles',
    'Autofocus in video mode',
    'Built-in flash',
    'Compact and lightweight for home studio',
    'Excellent for beginners and hobbyists'
  ]
};

// Recommended Lenses for 550D Home Studio
export const RECOMMENDED_LENSES: Lens[] = [
  {
    name: 'Canon EF 50mm f/1.8 STM',
    focalLength: '50mm',
    maxAperture: 'f/1.8',
    minFocusDistance: 0.35,
    weight: 160,
    compatibility: ['Canon EOS 550D'],
    useCase: 'Perfect for portrait photography in small spaces. Excellent bokeh with fast aperture.',
    price: '$100-150',
    recommendation: true
  },
  {
    name: 'Canon EF 35mm f/2.0 IS USM',
    focalLength: '35mm',
    maxAperture: 'f/2.0',
    minFocusDistance: 0.28,
    weight: 331,
    compatibility: ['Canon EOS 550D'],
    useCase: 'Ideal for environmental portraits and lifestyle photography in apartments.',
    price: '$350-450',
    recommendation: true
  },
  {
    name: 'Canon EF-S 18-55mm f/3.5-5.6 IS II',
    focalLength: '18-55mm',
    maxAperture: 'f/3.5-5.6',
    minFocusDistance: 0.28,
    weight: 190,
    compatibility: ['Canon EOS 550D'],
    useCase: 'Kit lens - versatile for various genres. Good for beginners.',
    price: '$150-250',
    recommendation: true
  },
  {
    name: 'Canon EF 85mm f/1.8 USM',
    focalLength: '85mm',
    maxAperture: 'f/1.8',
    minFocusDistance: 0.85,
    weight: 425,
    compatibility: ['Canon EOS 550D'],
    useCase: 'Professional portrait lens. Requires more space but produces stunning results.',
    price: '$300-400',
    recommendation: false
  },
  {
    name: 'Canon EF 24mm f/2.8 IS USM',
    focalLength: '24mm',
    maxAperture: 'f/2.8',
    minFocusDistance: 0.17,
    weight: 260,
    compatibility: ['Canon EOS 550D'],
    useCase: 'Wide-angle for environmental and real estate photos in tight spaces.',
    price: '$350-450',
    recommendation: false
  }
];

// Essential Accessories for Home Studio
export const HOME_STUDIO_ACCESSORIES: Accessory[] = [
  {
    name: 'Neewer Ring Light Kit',
    category: 'lighting',
    description: '18-inch LED ring light with stand, perfect for portrait and product photography',
    essential: true,
    spaceRequired: 'small',
    price: '$60-100'
  },
  {
    name: 'Neewer Photo Studio Softbox',
    category: 'modifier',
    description: 'Soft lighting modifier for diffused, even light. Great for portraits.',
    essential: true,
    spaceRequired: 'small',
    price: '$30-60'
  },
  {
    name: 'Reflector 5-in-1 Kit',
    category: 'modifier',
    description: 'Multi-surface reflector for bouncing and shaping light naturally',
    essential: true,
    spaceRequired: 'minimal',
    price: '$20-40'
  },
  {
    name: 'Photo Studio Backdrop Stand',
    category: 'support',
    description: 'Adjustable stand for backdrops. Portable and space-efficient.',
    essential: true,
    spaceRequired: 'small',
    price: '$30-60'
  },
  {
    name: 'White/Black Backdrop Fabric (5x7ft)',
    category: 'support',
    description: 'Professional backdrop for controlled studio photography',
    essential: true,
    spaceRequired: 'small',
    price: '$20-40'
  },
  {
    name: 'Photography Tripod',
    category: 'support',
    description: 'Sturdy tripod for consistent positioning and hands-free shooting',
    essential: true,
    spaceRequired: 'small',
    price: '$30-80'
  },
  {
    name: 'LED Panel Light (Dimmable)',
    category: 'lighting',
    description: 'Flat LED panel light, low heat, dimmable for various moods',
    essential: false,
    spaceRequired: 'small',
    price: '$50-150'
  },
  {
    name: 'Light Meter App/Device',
    category: 'other',
    description: 'Digital light meter or smartphone app for accurate exposure measurement',
    essential: false,
    spaceRequired: 'minimal',
    price: '$0-20'
  },
  {
    name: 'White Poster Board (22x28")',
    category: 'modifier',
    description: 'DIY reflector and fill board. Very affordable and effective.',
    essential: true,
    spaceRequired: 'small',
    price: '$5-10'
  },
  {
    name: 'Foam Core Sheets',
    category: 'modifier',
    description: 'DIY diffusers, flags, and modifiers. Lightweight and versatile.',
    essential: true,
    spaceRequired: 'small',
    price: '$10-20'
  },
  {
    name: 'Pop-up Background System',
    category: 'support',
    description: 'Collapsible backdrop system for quick setup and storage.',
    essential: false,
    spaceRequired: 'minimal',
    price: '$40-80'
  },
  {
    name: 'Wireless Remote Shutter Release',
    category: 'other',
    description: 'Wireless trigger for hands-free shooting in self-portraits',
    essential: false,
    spaceRequired: 'minimal',
    price: '$15-30'
  }
];

// Equipment Assessment
export const EQUIPMENT_ASSESSMENT = {
  cameraReadiness: {
    score: 8,
    notes: '550D is excellent for home studio work. Great sensor, compact, and reliable.'
  },
  recommendedNextPurchase: {
    1: '50mm f/1.8 STM lens (affordable and essential)',
    2: '18-inch ring light (most versatile lighting solution)',
    3: '5-in-1 reflector kit (natural light shaping)'
  },
  budgetTiers: {
    minimal: {
      cost: '$100-200',
      items: ['50mm f/1.8 lens', '5-in-1 reflector', 'Poster board DIY kit'],
      description: 'Basic setup for portrait photography with natural and DIY lighting'
    },
    starter: {
      cost: '$200-500',
      items: ['50mm f/1.8 lens', 'Ring light', 'Reflector kit', 'Backdrop stand', 'White backdrop fabric'],
      description: 'Complete beginner home studio setup'
    },
    intermediate: {
      cost: '$500-1000',
      items: ['35mm and 50mm lenses', 'Ring light', 'LED panel light', 'Backdrop system', 'Tripod', 'Modifiers'],
      description: 'Professional home studio with multiple lighting options'
    }
  }
};
