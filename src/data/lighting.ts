import { LightingSetup } from '@/types';

export const LIGHTING_SETUPS: LightingSetup[] = [
  // NATURAL LIGHT SETUPS
  {
    name: 'Window Light - Golden Hour',
    style: 'natural',
    equipment: ['Window', 'White reflector'],
    placement: [
      {
        position: 'Camera side (main light)',
        distance: 'Window 2-3 feet from subject',
        angle: '45 degrees to subject',
        notes: 'Early morning or late afternoon for warm, directional light'
      }
    ],
    intensity: 8,
    colorTemperature: '3500K-4000K (warm)',
    modifiers: ['Window frame (diffuser)', 'White poster board (fill)'],
    difficulty: 'easy',
    description: 'Use natural window light during golden hour. Free and beautiful, works in any apartment.',
    spaceRequired: 'minimal'
  },
  {
    name: 'Window Light - Overcast Day',
    style: 'natural',
    equipment: ['Window', 'White reflector'],
    placement: [
      {
        position: 'Near window',
        distance: 'Subject 3-4 feet from window',
        angle: 'Window acts as giant softbox',
        notes: 'Diffused light - perfect for flattering portraits without harsh shadows'
      }
    ],
    intensity: 6,
    colorTemperature: '5500K-6500K (neutral)',
    modifiers: ['Clouds as natural diffuser', 'Reflector for fill'],
    difficulty: 'easy',
    description: 'Overcast days provide perfect diffused light without purchasing modifiers. Most forgiving natural light.',
    spaceRequired: 'minimal'
  },

  // ONE LIGHT SETUPS
  {
    name: 'Single Ring Light - Portrait',
    style: 'one-light',
    equipment: ['Ring light 18-24 inches', 'Tripod'],
    placement: [
      {
        position: 'Behind camera at eye level',
        distance: '2-3 feet from subject',
        angle: 'Centered with camera',
        notes: 'Creates even, flattering light with characteristic ring catchlights'
      }
    ],
    intensity: 7,
    colorTemperature: '5500K (daylight)',
    modifiers: ['Ring light itself', 'Optional diffusion panel'],
    difficulty: 'easy',
    description: 'Ring light is perfect for apartment studios. Even, flattering light. Great for portraits and product photography.',
    spaceRequired: 'minimal'
  },
  {
    name: 'Single LED Panel - Soft Key Light',
    style: 'one-light',
    equipment: ['LED panel light (dimmable)', 'Softbox modifier', 'Stand'],
    placement: [
      {
        position: 'Off-camera left or right (45-90 degrees)',
        distance: '3-4 feet from subject',
        angle: '45 degree angle - classic key light',
        notes: 'Creates dimension while remaining soft and flattering'
      }
    ],
    intensity: 6,
    colorTemperature: '5500K (daylight)',
    modifiers: ['Softbox', 'Optional diffusion'],
    difficulty: 'easy',
    description: 'LED panel with softbox. Low heat, dimmable, space-efficient. Versatile for portraits and product work.',
    spaceRequired: 'small'
  },
  {
    name: 'Bounce Flash Setup',
    style: 'one-light',
    equipment: ['Canon 550D built-in or external flash', 'White poster board', 'Light stand'],
    placement: [
      {
        position: 'Bounced off white poster board',
        distance: '2-3 feet flash to bounce surface',
        angle: '45 degrees to subject',
        notes: 'Flash bounced creates soft, directional light'
      }
    ],
    intensity: 7,
    colorTemperature: '5500K (daylight)',
    modifiers: ['White poster board bounce', 'Optional foam core diffuser'],
    difficulty: 'moderate',
    description: 'DIY bounce flash. Affordable and produces soft light. Requires manual exposure control.',
    spaceRequired: 'minimal'
  },

  // TWO LIGHT SETUPS
  {
    name: 'Key + Fill Light - Classic Setup',
    style: 'two-light',
    equipment: ['LED panel (key light)', 'Reflector (fill)', 'Stands'],
    placement: [
      {
        position: 'Key light - camera right',
        distance: '3-4 feet from subject',
        angle: '45 degrees',
        notes: 'Main light source'
      },
      {
        position: 'Fill light - camera left',
        distance: '4-5 feet from subject',
        angle: 'Opposite side of key',
        notes: 'Reflector fills shadows. Creates dimension without harsh contrast'
      }
    ],
    intensity: 7,
    colorTemperature: '5500K',
    modifiers: ['Softbox on key light', 'Reflector as fill'],
    difficulty: 'moderate',
    description: 'Professional portrait lighting in small spaces. Key light + reflector fill creates beautiful dimension.',
    spaceRequired: 'small'
  },
  {
    name: 'Ring Light + Fill Reflector',
    style: 'two-light',
    equipment: ['Ring light', '5-in-1 reflector', 'Tripod', 'Stand'],
    placement: [
      {
        position: 'Ring light - behind camera',
        distance: '2-3 feet',
        angle: 'Centered',
        notes: 'Main light'
      },
      {
        position: 'Reflector - below camera',
        distance: '3-4 feet below subject',
        angle: 'Angled to bounce light upward',
        notes: 'Fills under-eye shadows'
      }
    ],
    intensity: 7,
    colorTemperature: '5500K',
    modifiers: ['Ring light', 'White or gold reflector surface'],
    difficulty: 'easy',
    description: 'Ring light with subtle fill. Creates even, professional lighting with minimal space needed.',
    spaceRequired: 'minimal'
  },

  // PRODUCT LIGHTING
  {
    name: 'Clamshell Lighting - Product Photography',
    style: 'two-light',
    equipment: ['Ring light (main)', 'LED panel or reflector (fill from below)', 'White table'],
    placement: [
      {
        position: 'Main light - ring light above product',
        distance: '2-3 feet above',
        angle: 'Directly overhead',
        notes: 'Casts even light on product surface'
      },
      {
        position: 'Fill light/reflector - below product',
        distance: '2 feet below',
        angle: 'Bouncing up into shadows',
        notes: 'Creates dimension without harsh shadows'
      }
    ],
    intensity: 8,
    colorTemperature: '5500K',
    modifiers: ['Diffusion paper', 'White reflectors'],
    difficulty: 'easy',
    description: 'Perfect for product photography, small items, and Instagram content. Very space-efficient.',
    spaceRequired: 'minimal'
  },
  {
    name: 'Side Lighting - Product Drama',
    style: 'two-light',
    equipment: ['LED panel (main)', 'Fill reflector', 'White backdrop'],
    placement: [
      {
        position: 'Main light - side of product',
        distance: '2-3 feet',
        angle: 'Extreme side - 90 degrees',
        notes: 'Creates texture and dimension'
      },
      {
        position: 'Fill reflector - opposite side',
        distance: '2-3 feet',
        angle: 'Reflects light back into shadows',
        notes: 'Maintains image detail'
      }
    ],
    intensity: 6,
    colorTemperature: '5500K',
    modifiers: ['Optional diffusion', 'Reflector'],
    difficulty: 'moderate',
    description: 'Creates dramatic, professional product photos with interesting texture and shape.',
    spaceRequired: 'small'
  }
];

// APARTMENT-SPECIFIC LIGHTING GUIDE
export const APARTMENT_LIGHTING_GUIDE = {
  studioSize: {
    studio: {
      recommendation: 'Maximize natural light. Use ring light or small LED panels.',
      setups: ['Window Light - Golden Hour', 'Ring Light Portrait', 'Bounce Flash Setup'],
      tips: [
        'Use white walls as bounce surfaces',
        'Declutter shooting area before sessions',
        'Position furniture out of frame',
        'Consider portable, lightweight equipment'
      ]
    },
    oneBedroom: {
      recommendation: 'Great for home studio. Use bedroom or living room.',
      setups: ['Window Light', 'Ring Light + Reflector', 'Key + Fill Light'],
      tips: [
        'Designate a shooting corner',
        'Use natural light during the day',
        'Add supplemental LED panels for evening shoots',
        'Backdrop stand takes minimal space when collapsed'
      ]
    },
    twoBedroom: {
      recommendation: 'Can dedicate one room to studio setup.',
      setups: ['All setups available', 'Ring Light + Fill', 'Key + Fill Light'],
      tips: [
        'Use spare bedroom as studio space',
        'Leave equipment set up between sessions',
        'Can use more advanced multi-light setups',
        'More room for different backdrop options'
      ]
    }
  },
  
  noiseLimitations: {
    yes: {
      recommendation: 'Avoid flash, use silent LED panels and ring lights',
      equipment: ['LED panel lights', 'Ring light', 'Reflectors', 'Natural window light'],
      avoid: ['Flash', 'Motorized lights', 'Moving equipment during shoots']
    },
    no: {
      recommendation: 'Flash acceptable. More equipment options available.',
      equipment: ['All lighting types', 'Flash', 'Motorized modifiers'],
      note: 'Still recommend LED panels for best heat management and silence'
    }
  },

  budgetLightingOptions: {
    free: [
      {
        setup: 'Window Light Golden Hour',
        cost: 'Free',
        requirements: 'North-facing or shaded window during golden hour',
        quality: 'Professional results with patience and timing'
      },
      {
        setup: 'DIY Bounce Board',
        cost: 'Free-$10 (poster board)',
        requirements: 'White poster board, white wall, or bedsheet',
        quality: 'Excellent fill light and reflector'
      },
      {
        setup: 'Bedsheet Diffuser',
        cost: 'Free (materials you have)',
        requirements: 'White bedsheet on window frame',
        quality: 'Softens harsh natural light beautifully'
      }
    ],
    budget: [
      {
        setup: 'Ring Light ($50-100)',
        cost: '$50-100',
        requirements: 'Ring light, tripod (often included)',
        quality: 'Professional results, very versatile'
      },
      {
        setup: '5-in-1 Reflector Kit ($20-40)',
        cost: '$20-40',
        requirements: 'Reflector kit, small stands',
        quality: 'Essential for controlling light direction'
      }
    ],
    intermediate: [
      {
        setup: 'LED Panel + Softbox ($80-150)',
        cost: '$80-150',
        requirements: 'Dimmable LED panel, softbox modifier',
        quality: 'Versatile, professional lighting'
      }
    ]
  },

  problemSolutions: {
    'Too much sunlight': 'Use sheer curtains to diffuse. White bedsheet works too. Or shoot overcast days.',
    'Not enough light': 'Combine window light with reflector. Add ring light or LED panel.',
    'Harsh shadows': 'Add fill light with reflector. Use diffusion. Bounce light off white surfaces.',
    'Color cast issues': 'Match color temperature: sunrise/sunset (warm), midday (cool), LED panels (5500K)',
    'No space for lighting stands': 'Use clamp lights, spring clamps on furniture, handheld reflectors',
    'Noise restrictions': 'Use silent LED lights and ring lights. Avoid flash and moving equipment.',
    'Limited ceiling height': 'Use overhead ring light. Position lights at angles rather than overhead.',
    'Small room shadows': 'Use more reflectors. Increase fill light. Position subject away from back wall.'
  }
};
