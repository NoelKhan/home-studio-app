import { Background } from '@/types';

export const BACKGROUND_OPTIONS: Background[] = [
  // PHYSICAL BACKDROPS
  {
    type: 'physical',
    name: 'White Seamless Backdrop',
    diy: false,
    description: 'Professional white paper or fabric backdrop. Creates clean, minimal look.',
    cost: '$30-60',
    dimensions: 'Standard 5x7 or 6x9 feet',
    spaceRequired: 'small',
    materials: ['Seamless backdrop paper or fabric', 'Backdrop stand or mounting']
  },
  {
    type: 'physical',
    name: 'Black Seamless Backdrop',
    diy: false,
    description: 'Black backdrop for dramatic, elegant looks. Great for product photography.',
    cost: '$30-60',
    dimensions: 'Standard 5x7 or 6x9 feet',
    spaceRequired: 'small',
    materials: ['Seamless backdrop paper or fabric', 'Backdrop stand']
  },
  {
    type: 'physical',
    name: 'Gray Seamless Backdrop',
    diy: false,
    description: 'Versatile gray backdrop works with most clothing and styles.',
    cost: '$30-60',
    dimensions: '5x7 or 6x9 feet',
    spaceRequired: 'small',
    materials: ['Seamless backdrop paper or fabric', 'Backdrop stand']
  },
  {
    type: 'physical',
    name: 'Textured Fabric Backdrop',
    diy: false,
    description: 'Textured fabric adds visual interest without being busy.',
    cost: '$40-80',
    dimensions: '5x7 feet',
    spaceRequired: 'small',
    materials: ['Textured fabric', 'Stand or mounting']
  },
  {
    type: 'physical',
    name: 'Wood Wall Backdrop',
    diy: true,
    description: 'DIY wood plank wall creates rustic, warm aesthetic. Build from pallet boards or purchase pre-made. Very versatile.',
    cost: '$50-150',
    dimensions: 'Variable, build to fit space',
    spaceRequired: 'small',
    materials: ['Pallet boards or reclaimed wood', 'Paint or stain', 'Mounting hardware', '4x4 frame or wall mounting']
  },
  {
    type: 'physical',
    name: 'Brick Wall Backdrop',
    diy: true,
    description: 'Brick backdrop for industrial or casual portraits. Can be painted or left natural. Use actual brick wall in apartment or create with tile/paint.',
    cost: '$40-100',
    dimensions: 'Variable',
    spaceRequired: 'small',
    materials: ['Brick tiles or painted plywood to look like brick', 'Mounting hardware']
  },
  {
    type: 'physical',
    name: 'Draped Fabric Backdrop',
    diy: true,
    description: 'Simple draped fabric creates soft, elegant look. Black, white, or colored fabric draped naturally on stand.',
    cost: '$20-50',
    dimensions: '5x8 feet of fabric',
    spaceRequired: 'small',
    materials: ['Cotton fabric, linen, or velvet', 'Hanging rod or string', 'Clamps or pins']
  },
  {
    type: 'physical',
    name: 'Wooden Door Backdrop',
    diy: true,
    description: 'Reclaimed or painted wooden door creates character. Adds texture and interest to portraits.',
    cost: '$30-100',
    dimensions: 'Door-sized (approximately 3x7 feet)',
    spaceRequired: 'small',
    materials: ['Wooden door', 'Paint (optional)', 'Backdrop stand or frame']
  },

  // NATURAL BACKGROUNDS
  {
    type: 'natural',
    name: 'Window Light Background',
    diy: true,
    description: 'Use apartment window as backdrop with natural light. Shoot toward window to create bright, airy background.',
    cost: '$0',
    dimensions: 'Variable based on window',
    spaceRequired: 'minimal',
    materials: ['Window with good light']
  },
  {
    type: 'natural',
    name: 'Blurred Room Background',
    diy: true,
    description: 'Use apartment interior - living room, bedroom - thrown out of focus. Position subject 6-8 feet from camera, background naturally blurs with wide aperture.',
    cost: '$0',
    dimensions: 'Apartment interior',
    spaceRequired: 'medium',
    materials: ['Apartment space', 'Wide aperture lens (f/1.8 or wider)']
  },
  {
    type: 'natural',
    name: 'White Wall Background',
    diy: true,
    description: 'Simple, clean white wall in apartment. Perfect for portraits. Requires good lighting to avoid gray cast.',
    cost: '$0',
    dimensions: 'Variable',
    spaceRequired: 'minimal',
    materials: ['White wall in apartment']
  },
  {
    type: 'natural',
    name: 'Colored Wall Background',
    diy: true,
    description: 'Use existing colored wall in apartment - bedroom, accent wall, etc. Add personality. Ensure color complements subject\'s clothing.',
    cost: '$0',
    dimensions: 'Variable',
    spaceRequired: 'minimal',
    materials: ['Colored wall in apartment']
  },
  {
    type: 'natural',
    name: 'Texture Wall Background',
    diy: true,
    description: 'Textured wall (popcorn ceiling paint, stucco) adds interest. Can be beautiful if lit properly.',
    cost: '$0',
    dimensions: 'Variable',
    spaceRequired: 'minimal',
    materials: ['Textured surface in apartment']
  },

  // VIRTUAL/DIGITAL BACKGROUNDS
  {
    type: 'virtual',
    name: 'Solid Color Blur (In-Post)',
    diy: true,
    description: 'Add blurred color background in post-processing. Use any apartment background, blur and desaturate in post. Very flexible.',
    cost: '$0-20 (software)',
    dimensions: 'N/A - digital',
    spaceRequired: 'minimal',
    materials: ['Photo editing software (Photoshop, free alternatives)', 'Original image']
  },
  {
    type: 'virtual',
    name: 'Bokeh Overlay (Artificial)',
    diy: true,
    description: 'Create bokeh balls or light effect in post-processing. Professional look, fully controllable in post.',
    cost: '$0',
    dimensions: 'N/A - digital',
    spaceRequired: 'minimal',
    materials: ['Post-processing software', 'Bokeh overlays (free or paid)']
  }
];

// APARTMENT-SIZED SPACE PLANNING
export const SPACE_CONFIGURATIONS = {
  studio: {
    squareFeet: '250-400',
    shootingArea: '4x5 feet minimum',
    maxDepth: '6-8 feet',
    recommendations: {
      backdrop: 'Lightweight pop-up or fabric stand, fold away after shoots',
      camera: 'Use fixed position, move subject back/forward for framing',
      lighting: 'Ring light or single LED panel - both portable',
      furniture: 'Minimize furniture in frame - move non-essentials'
    },
    poses: ['Sitting', 'Kneeling', 'Against wall', 'Close-up/headshots'],
    genres: ['Headshot', 'Product', 'Self-portrait', 'Close-up portrait'],
    tips: [
      'Measure available space before buying equipment',
      'Use window light during day to minimize lighting clutter',
      'Collapsible equipment essential for space management',
      'Vertical storage for backdrops and stands',
      'Move furniture into bedroom before shoots'
    ]
  },
  
  oneBedroom: {
    squareFeet: '600-800',
    shootingArea: '8x10 feet',
    maxDepth: '10-12 feet',
    recommendations: {
      backdrop: 'Dedicated stand, can be left up between shoots',
      camera: 'Tripod with room to move around subject',
      lighting: 'Ring light + LED panel, or window light + reflectors',
      furniture: 'Create corner studio, minimal furniture rearrangement'
    },
    poses: ['All poses available', 'Standing', 'Sitting', 'Full-length'],
    genres: ['All genres', 'Couple poses possible'],
    tips: [
      'Designate bedroom or corner as studio area',
      'Window light excellent if available',
      'Can set up semi-permanent backdrop',
      'Room between camera and subject for varied framing',
      'Living room often best for multiple backdrops'
    ]
  },
  
  twoBedroom: {
    squareFeet: '850-1100',
    shootingArea: '10x12 feet',
    maxDepth: '12-15 feet',
    recommendations: {
      backdrop: 'Multiple backdrop options, dedicated space',
      camera: 'Full freedom to move around subject',
      lighting: 'Multiple light setups possible, key + fill + accent',
      furniture: 'Dedicated studio room possible'
    },
    poses: ['All poses', 'Dynamic movement poses'],
    genres: ['All genres at professional level', 'Couples easily'],
    tips: [
      'Spare bedroom can become full studio',
      'Light multiple setups simultaneously',
      'Professional home studio achievable',
      'Room for equipment storage between shoots',
      'Can accommodate clients for bookings'
    ]
  }
};

// DIY BACKDROP GUIDES
export const DIY_BACKDROPS = {
  whitePaperWall: {
    name: 'White Paper Roll Wall',
    cost: '$15-25',
    timeToMake: '15 minutes',
    durability: 'One-time use to 5-10 uses',
    materials: [
      'Large white paper roll (9-12 ft wide)',
      'Painter\'s tape or small nails',
      'Cardboard tube stand (included with roll)'
    ],
    instructions: [
      'Unroll paper to desired length',
      'Mount on wall with painter\'s tape (doesn\'t damage walls)',
      'Let paper curve naturally down to floor for seamless look',
      'Position lights to avoid casting wall shadows'
    ],
    pros: ['Cheap', 'Clean look', 'Quick setup', 'Replaceable'],
    cons: ['Can wrinkle', 'One-time use for creased paper', 'Takes floor space']
  },

  bedsheetsBackdrop: {
    name: 'Bedsheet Backdrop',
    cost: '$0 (use existing sheets)',
    timeToMake: '10 minutes',
    durability: 'Reusable indefinitely',
    materials: [
      'White or colored bedsheet',
      'Tension rod or PVC pipe',
      'Clamps or sturdy tape',
      'Stand or wall mounting'
    ],
    instructions: [
      'Hang sheet on tension rod or pipe',
      'Mount between two stands or on wall',
      'Smooth out wrinkles before shooting',
      'Light from behind reduces wrinkles'
    ],
    pros: ['Free', 'Washable', 'Reusable', 'Wrinkles = texture'],
    cons: ['May need ironing', 'Can show folds', 'Fabric weight affects drape']
  },

  palletWoodBackdrop: {
    name: 'Pallet Wood Wall',
    cost: '$30-80',
    timeToMake: '2-4 hours assembly',
    durability: '2-3 years',
    materials: [
      ' 3-4 wooden pallets (often free from stores)',
      'Wood stain or paint',
      'Mounting hardware',
      '2x4 frame boards'
    ],
    instructions: [
      'Disassemble or use pallets as-is',
      'Arrange in desired pattern',
      'Apply stain or paint',
      'Build support frame',
      'Mount to wall or backdrop stand',
      'Add weight to base for stability'
    ],
    pros: ['Professional look', 'Reusable', 'Customizable color', 'Trendy aesthetic'],
    cons: ['Time-consuming assembly', 'Heavy', 'Weather affects wood']
  },

  paintedPlywoodBackdrop: {
    name: 'Painted Plywood Panels',
    cost: '$40-100',
    timeToMake: '3-4 hours + drying time',
    durability: '3+ years',
    materials: [
      'Plywood sheets (4x8 ft)',
      'Paint - various colors/finishes',
      'Primer',
      'Support frame or stand'
    ],
    instructions: [
      'Cut plywood to desired sizes',
      'Prime with primer',
      'Paint with desired finish',
      'Mount to stand or wall',
      'Can paint different colors on each side'
    ],
    pros: ['Durable', 'Customizable colors', 'Smooth or textured finish possible', 'Reusable'],
    cons: ['Heavy', 'Takes drying time', 'Setup space needed', 'Need saw for cutting']
  },

  fabricDrapedBackdrop: {
    name: 'Draped Fabric Backdrop',
    cost: '$20-60',
    timeToMake: '20 minutes',
    durability: 'Reusable indefinitely',
    materials: [
      'Fabric bolt (cotton, linen, or velvet)',
      'Hanging rod or string',
      'C-clamps or spring clamps',
      'Backdrop stand'
    ],
    instructions: [
      'Hang rod on backdrop stand or wall',
      'Drape fabric naturally',
      'Let fabric curve and bunch for organic look',
      'Safety-pin or clamp in place',
      'Light to enhance fabric texture'
    ],
    pros: ['Elegant look', 'Soft shadows from fabric', 'Versatile colors', 'Quick setup'],
    cons: ['Wrinkles look like wrinkles', 'May need steaming', 'Takes floor space']
  },

  brickTileBackdrop: {
    name: 'Brick Tile or Stenciled Backdrop',
    cost: '$60-150',
    timeToMake: '4-6 hours',
    durability: '3+ years',
    materials: [
      'Brick tiles or foam brick tiles',
      'Plywood base',
      'Adhesive',
      'Mortar (if using real tiles)'
    ],
    instructions: [
      'Mount plywood sheet to backing frame',
      'Arrange and apply brick tiles',
      'Grout or seal (if needed)',
      'Mount to stand',
      'Can also stencil brick pattern on plywood'
    ],
    pros: ['Industrial/rustic aesthetic', 'Durable', 'Professional look'],
    cons: ['Heavy', 'Time-consuming setup', 'Grout can be messy']
  }
};

// SPACE OPTIMIZATION TIPS
export const SPACE_OPTIMIZATION = {
  maximizeNaturalLight: [
    'Position shooting area near windows',
    'Use sheer curtains to diffuse harsh sunlight',
    'Shoot during golden hour (early morning or late afternoon)',
    'Overcast days provide perfect diffused light',
    'Clean windows increase light penetration'
  ],

  minimizeSetupFootprint: [
    'Use lightweight, collapsible equipment',
    'Wall-mounted stands instead of floor stands where possible',
    'Vertical storage for backdrops and stands',
    'Fold equipment immediately after use',
    'Use furniture that already exists in apartment'
  ],

  furnitureUse: [
    'Chairs as seating, props, or support',
    'Couch arms for positioning',
    'Bed as shooting platform for low angles',
    'Tables for product photography',
    'Shelving as rustic backgrounds'
  ],

  creativeBackgrounds: [
    'Use apartment walls without additional backdrop',
    'Windows as natural backdrop',
    'Mirrors for creative compositions',
    'Shelving and decor as textured backgrounds',
    'Doorways for framing'
  ],

  lightingSpaceSaving: [
    'Ring light mounted on wall or stand',
    'LED panels flat against wall when not in use',
    'String lights or fairy lights for ambient',
    'Window light requires no additional equipment',
    'Reflectors fold completely flat'
  ]
};
