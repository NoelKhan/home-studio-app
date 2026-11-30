// Shot lists and the pre-shoot checklist that new plans start from.

export interface TemplateShot {
  name: string;
  description: string;
  settings: string;
  notes?: string;
}

export interface ShootTemplate {
  id: string;
  name: string;
  genre: string;
  description: string;
  duration: string;
  shots: TemplateShot[];
  tips: string[];
}

export const SHOOT_TEMPLATES: ShootTemplate[] = [
  {
    id: 'linkedin-headshot',
    name: 'LinkedIn Headshot Session',
    genre: 'headshot',
    description: 'Professional headshots for LinkedIn and business profiles',
    duration: '30-45 minutes',
    shots: [
      {
        name: 'Classic Headshot',
        description: 'Shoulders up, direct eye contact, slight smile',
        settings: 'f/4, 1/125s, ISO 400',
        notes: 'Most important shot - get this right first',
      },
      {
        name: 'Friendly Smile',
        description: 'Genuine smile showing teeth, approachable',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'Serious Professional',
        description: 'Confident, no smile, business-like',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: '3/4 Turn Left',
        description: 'Face turned 45° to left, eyes to camera',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: '3/4 Turn Right',
        description: 'Face turned 45° to right, eyes to camera',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'Environmental',
        description: 'Pull back to show more of setting/context',
        settings: 'f/5.6, 1/125s, ISO 400',
        notes: 'Good for website About pages',
      },
    ],
    tips: [
      'Wear solid colors (blue, gray, white work best)',
      'Avoid patterns and logos',
      'Check collar/hair between each setup',
      'Shoot tethered to review on larger screen',
    ],
  },
  {
    id: 'product-flat-lay',
    name: 'Product Flat Lay Session',
    genre: 'product',
    description: 'Top-down product photography for e-commerce',
    duration: '1-2 hours for 5-10 products',
    shots: [
      {
        name: 'Hero Shot',
        description: 'Main product image, clean white background',
        settings: 'f/8, 1/125s, ISO 200',
        notes: 'Primary listing image',
      },
      {
        name: 'Detail Close-up',
        description: 'Macro of key feature or texture',
        settings: 'f/5.6, 1/125s, ISO 200',
      },
      {
        name: '45° Angle',
        description: 'Product at angle showing depth',
        settings: 'f/8, 1/125s, ISO 200',
      },
      {
        name: 'Scale Reference',
        description: 'Product with size reference (hand, coin)',
        settings: 'f/8, 1/125s, ISO 200',
      },
      {
        name: 'Lifestyle Context',
        description: 'Product in use or styled setting',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'Packaging Shot',
        description: 'Product with packaging if applicable',
        settings: 'f/8, 1/125s, ISO 200',
      },
      {
        name: 'Group/Collection',
        description: 'Multiple products or variants together',
        settings: 'f/11, 1/125s, ISO 200',
      },
    ],
    tips: [
      'Use tripod - consistency is key',
      'Shoot extra for color variants',
      'Clean products thoroughly before shooting',
      'Use same lighting for entire collection',
    ],
  },
  {
    id: 'self-portrait',
    name: 'Self-Portrait Session',
    genre: 'self-portrait',
    description: 'Creative self-portraits for personal branding',
    duration: '1-2 hours',
    shots: [
      {
        name: 'Standard Portrait',
        description: 'Classic headshot, timer + tripod',
        settings: 'f/4, 1/125s, ISO 400',
        notes: 'Start simple to nail focus',
      },
      {
        name: 'Full Body',
        description: 'Standing pose showing full outfit',
        settings: 'f/5.6, 1/125s, ISO 400',
      },
      {
        name: 'Sitting/Working',
        description: 'At desk, laptop, or workspace',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'Looking Away',
        description: 'Contemplative, profile or 3/4 view',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'High Angle',
        description: 'Camera above looking down',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'Low Angle',
        description: 'Camera below looking up - powerful',
        settings: 'f/5.6, 1/125s, ISO 400',
      },
      {
        name: 'Window Light',
        description: 'Using natural window light only',
        settings: 'f/2.8, 1/60s, ISO 800',
      },
      {
        name: 'Creative/Artistic',
        description: 'Experimental lighting or poses',
        settings: 'Vary based on concept',
      },
    ],
    tips: [
      'Use 10-second timer or remote trigger',
      'Mark your position on floor with tape',
      'Take test shots with object at your position',
      'Use interval shooting for variety',
    ],
  },
  {
    id: 'small-product',
    name: 'Small Product (Jewelry/Crafts)',
    genre: 'product',
    description: 'Detailed shots of small items like jewelry, crafts, or accessories',
    duration: '30-60 minutes per item',
    shots: [
      {
        name: 'Front View',
        description: 'Straight-on, full product visible',
        settings: 'f/11, 1/125s, ISO 200',
      },
      {
        name: 'Angled View',
        description: '45° angle showing dimension',
        settings: 'f/11, 1/125s, ISO 200',
      },
      {
        name: 'Detail/Texture',
        description: 'Extreme close-up of craftsmanship',
        settings: 'f/8, 1/125s, ISO 200',
        notes: 'May need extension tubes or macro',
      },
      {
        name: 'In Hand',
        description: 'Showing scale and wearability',
        settings: 'f/5.6, 1/125s, ISO 400',
      },
      {
        name: 'Styled Scene',
        description: 'With complementary props',
        settings: 'f/5.6, 1/125s, ISO 400',
      },
      {
        name: 'On Model',
        description: 'Being worn (if applicable)',
        settings: 'f/4, 1/125s, ISO 400',
      },
    ],
    tips: [
      'Use macro lens or extension tubes',
      'Small items need f/8-f/11 for full sharpness',
      'Watch for dust and fingerprints',
      'Consider focus stacking for tiny items',
    ],
  },
  {
    id: 'food-photography',
    name: 'Food Photography Session',
    genre: 'food',
    description: 'Appetizing food shots for menu, social media, or blog',
    duration: '15-30 minutes per dish (food gets cold!)',
    shots: [
      {
        name: 'Hero Overhead',
        description: '90° top-down flat lay',
        settings: 'f/5.6, 1/125s, ISO 400',
      },
      {
        name: '45° Angle',
        description: 'Most common food angle',
        settings: 'f/4, 1/125s, ISO 400',
        notes: 'Shows height and depth',
      },
      {
        name: 'Straight On',
        description: 'Eye level with plate/dish',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'Detail Shot',
        description: 'Close-up of texture/ingredient',
        settings: 'f/2.8, 1/125s, ISO 400',
      },
      {
        name: 'In Action',
        description: 'Pouring sauce, cutting, steam',
        settings: 'f/4, 1/250s, ISO 800',
      },
      {
        name: 'Table Scene',
        description: 'Multiple dishes, hands, context',
        settings: 'f/5.6, 1/125s, ISO 400',
      },
    ],
    tips: [
      'Work fast - food has a short window',
      'Use natural window light when possible',
      'Have backup/double portions ready',
      'Spray water for freshness, oil for shine',
    ],
  },
  {
    id: 'portfolio-variety',
    name: 'Portfolio Builder Session',
    genre: 'portrait',
    description: 'Variety of shots to build a diverse portfolio',
    duration: '2-3 hours',
    shots: [
      {
        name: 'Classic Headshot',
        description: 'Clean, professional, timeless',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'Environmental Portrait',
        description: 'Subject in context/setting',
        settings: 'f/5.6, 1/125s, ISO 400',
      },
      {
        name: 'High Key',
        description: 'Bright, clean, minimal shadows',
        settings: 'f/8, 1/125s, ISO 200',
      },
      {
        name: 'Low Key',
        description: 'Dramatic, dark, moody',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'Black & White',
        description: 'Shoot for B&W conversion',
        settings: 'f/4, 1/125s, ISO 400',
        notes: 'High contrast works best',
      },
      {
        name: 'Color Story',
        description: 'Intentional color theme/palette',
        settings: 'f/4, 1/125s, ISO 400',
      },
      {
        name: 'Movement/Action',
        description: 'Hair flip, fabric motion',
        settings: 'f/4, 1/500s, ISO 800',
      },
      {
        name: 'Experimental',
        description: 'Try something new/creative',
        settings: 'Vary based on concept',
      },
    ],
    tips: [
      'Plan outfit changes for variety',
      'Mix lighting setups throughout',
      'Include at least one risk/experimental shot',
      'Aim for portfolio diversity, not just safety',
    ],
  },
];

export interface ChecklistTemplateItem {
  category: string;
  item: string;
  description: string;
}

export const PRESHOOT_CHECKLIST: ChecklistTemplateItem[] = [
  {
    category: 'Equipment',
    item: 'Camera Body',
    description: 'Charged and ready',
  },
  {
    category: 'Equipment',
    item: 'Lens',
    description: 'Clean and attached to camera',
  },
  {
    category: 'Equipment',
    item: 'Memory Card',
    description: 'Formatted with enough space (8GB+ recommended)',
  },
  {
    category: 'Equipment',
    item: 'Spare Battery',
    description: 'Fully charged backup battery',
  },
  {
    category: 'Equipment',
    item: 'Tripod/Stand',
    description: 'Set up and stable',
  },
  {
    category: 'Equipment',
    item: 'Remote/Timer',
    description: 'For self-portraits or long exposures',
  },
  {
    category: 'Lighting',
    item: 'Main Light',
    description: 'Ring light, softbox, or window position',
  },
  {
    category: 'Lighting',
    item: 'Reflector',
    description: 'For fill light and bounce',
  },
  {
    category: 'Lighting',
    item: 'Light Stands',
    description: 'Positioned and secure',
  },
  {
    category: 'Lighting',
    item: 'Diffusion Material',
    description: 'Softbox, curtains, or paper for soft light',
  },
  {
    category: 'Background',
    item: 'Backdrop Setup',
    description: 'Hung or positioned properly',
  },
  {
    category: 'Background',
    item: 'Wrinkle Check',
    description: 'Steam or iron out wrinkles',
  },
  {
    category: 'Background',
    item: 'Background Distance',
    description: 'Enough separation from subject',
  },
  {
    category: 'Space',
    item: 'Clear Floor',
    description: 'Remove tripping hazards and clutter',
  },
  {
    category: 'Space',
    item: 'Shooting Distance',
    description: 'Enough room between camera and subject',
  },
  {
    category: 'Space',
    item: 'Props Ready',
    description: 'Chairs, stools, or tables in position',
  },
  {
    category: 'Settings',
    item: 'ISO Setting',
    description: 'Set for current lighting (100-800 ideal)',
  },
  {
    category: 'Settings',
    item: 'Aperture',
    description: 'f/1.8-4 for portraits, f/8+ for products',
  },
  {
    category: 'Settings',
    item: 'White Balance',
    description: 'Match to lighting type',
  },
  {
    category: 'Settings',
    item: 'Focus Mode',
    description: 'Single point AF for portraits',
  },
  {
    category: 'Settings',
    item: 'Image Quality',
    description: 'RAW or highest JPEG quality',
  },
  {
    category: 'Final',
    item: 'Test Shot',
    description: 'Take and review test image',
  },
  {
    category: 'Final',
    item: 'Exposure Check',
    description: 'Histogram looks good',
  },
  {
    category: 'Final',
    item: 'Focus Check',
    description: 'Eyes/product are sharp',
  },
  {
    category: 'Final',
    item: 'Composition',
    description: 'Framing looks good',
  },
];
