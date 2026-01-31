import { Pose } from '@/types';

export const POSE_DATABASE: Pose[] = [
  // PORTRAIT POSES
  {
    id: 'portrait-1',
    name: 'Classic Headshot',
    description: 'Directly face camera with natural expression',
    genre: ['headshot', 'portrait'],
    difficulty: 'beginner',
    spaceRequired: 'minimal',
    tips: [
      'Relax shoulders - drop them back and down',
      'Chin slightly forward to define jawline',
      'Eye contact with camera',
      'Slight smile or neutral expression',
      'Position head straight or slight tilt (avoid tilting away from camera)',
      'Create space between neck and shoulder'
    ],
    focusPoints: ['Eyes', 'Skin texture', 'Hair detail'],
    flatteningTips: [
      'Use 50mm or 85mm lens for flattering facial proportions',
      'Position subject 6-8 feet from camera to avoid wide-angle distortion',
      'Soft, directional light minimizes facial imperfections'
    ]
  },
  {
    id: 'portrait-2',
    name: 'Over-Shoulder Look',
    description: 'Subject looks over shoulder at camera',
    genre: ['portrait', 'lifestyle'],
    difficulty: 'beginner',
    spaceRequired: 'small',
    tips: [
      'Position body at 45 degrees from camera',
      'Turn head to look back over shoulder',
      'Creates dynamic, engaging composition',
      'Good for showing environment while maintaining portrait focus',
      'Works well for environmental portraits'
    ],
    focusPoints: ['Eyes', 'Expression', 'Body line'],
    flatteningTips: [
      'Avoid exaggerated shoulder rotation - keep natural',
      'Position the shoulder closer to camera to flatten',
      'Create triangular composition with body and head'
    ]
  },
  {
    id: 'portrait-3',
    name: 'Profile Shot',
    description: 'Complete side profile of face',
    genre: ['portrait', 'headshot'],
    difficulty: 'beginner',
    spaceRequired: 'minimal',
    tips: [
      'Position subject at 90 degrees to camera',
      'Ensure good lighting on facial features',
      'Watch for ear position - usually flattering to show ear',
      'Neck length appears longer in profile',
      'Good for defined jawline or interesting profile'
    ],
    focusPoints: ['Profile line', 'Jawline', 'Eye'],
    flatteningTips: [
      'Light from side opposite camera shows dimension',
      'Slight fill light prevents lost detail',
      'Position at camera height, not above or below'
    ]
  },
  {
    id: 'portrait-4',
    name: '3/4 View Pose',
    description: 'Face between full front and profile',
    genre: ['portrait', 'headshot'],
    difficulty: 'beginner',
    spaceRequired: 'minimal',
    tips: [
      'Most flattering angle for most faces',
      'Rotate body 45 degrees, head 45 degrees further',
      'Shows facial structure and features',
      'Engage both eyes slightly with camera',
      'Classic portrait pose used for centuries'
    ],
    focusPoints: ['Eyes', 'Cheekbones', 'Jawline'],
    flatteningTips: [
      'Camera height slightly above subject (tilted down)',
      'Creates most flattering perspective',
      'Works for all face shapes'
    ]
  },
  {
    id: 'portrait-5',
    name: 'Chin Down Pose',
    description: 'Subtle chin down angle for definition',
    genre: ['portrait'],
    difficulty: 'beginner',
    spaceRequired: 'minimal',
    tips: [
      'Slightly tuck chin down and forward',
      'Creates jaw definition and reduces double chin appearance',
      'Eyes naturally look slightly up at camera',
      'Very flattering for most people',
      'Especially good for subjects wanting sharper jawline'
    ],
    focusPoints: ['Jawline', 'Eyes', 'Cheekbones'],
    flatteningTips: [
      'Perfect for round or softer face shapes',
      'Minimal light angle - just 15-20 degrees',
      'Creates shadow definition under jawline'
    ]
  },

  // COUPLE POSES
  {
    id: 'couple-1',
    name: 'Face-to-Face Intimate',
    description: 'Couple facing each other closely',
    genre: ['couple'],
    difficulty: 'beginner',
    spaceRequired: 'small',
    tips: [
      'Stand close, forehead to forehead or cheek to cheek',
      'Create diagonal angle with bodies',
      'One person slightly behind',
      'Natural arm placement - around waist or holding hands',
      'Soft eye contact or closed eyes shows intimacy'
    ],
    focusPoints: ['Connection', 'Faces', 'Hand placement'],
    flatteningTips: [
      'Position lighter person slightly in front to avoid being hidden',
      'Use soft side lighting to show faces equally',
      'Slight downward camera angle includes both faces well'
    ]
  },
  {
    id: 'couple-2',
    name: 'Back-to-Back Pose',
    description: 'Couple back-to-back looking away',
    genre: ['couple'],
    difficulty: 'beginner',
    spaceRequired: 'small',
    tips: [
      'Stand back-to-back, slightly apart',
      'Both look away from camera at angles',
      'Creates sense of togetherness while maintaining individual space',
      'Good for showing personalities',
      'Works great with interesting backgrounds'
    ],
    focusPoints: ['Connection', 'Background', 'Profile lines'],
    flatteningTips: [
      'Slightly different heights adds interest',
      'Position in profile or 3/4 view',
      'Let heads touch or be close together'
    ]
  },

  // PRODUCT PHOTOGRAPHY POSES
  {
    id: 'product-1',
    name: 'Product Straight On',
    description: 'Product centered, directly facing camera',
    genre: [],
    difficulty: 'beginner',
    spaceRequired: 'minimal',
    tips: [
      'Position product dead center in frame',
      'Flat lighting - even illumination across product',
      'No shadows or minimal shadow',
      'Clean background - white or seamless',
      'Perfect for catalog or e-commerce photos'
    ],
    focusPoints: ['Product details', 'Texture', 'Color accuracy'],
    flatteningTips: [
      'Use ring light overhead for even illumination',
      'Clamshell lighting eliminates shadows',
      'Camera directly in line with product'
    ]
  },
  {
    id: 'product-2',
    name: 'Product 45 Degree Angle',
    description: 'Product at 45-degree angle showing dimension',
    genre: [],
    difficulty: 'beginner',
    spaceRequired: 'minimal',
    tips: [
      'Rotate product 45 degrees to show depth',
      'Shows more interesting view than straight-on',
      'Highlights shape and dimension',
      'Side lighting creates texture visibility',
      'More sophisticated than straight product shot'
    ],
    focusPoints: ['Shape', 'Dimension', 'Texture'],
    flatteningTips: [
      'One side light, opposite fill light',
      'Creates professional product photography look',
      'Emphasizes three-dimensionality'
    ]
  },

  // SELF-PORTRAIT POSES
  {
    id: 'selfie-1',
    name: 'Arm Extended Selfie',
    description: 'Holding camera at arm length',
    genre: ['self-portrait'],
    difficulty: 'beginner',
    spaceRequired: 'minimal',
    tips: [
      'Hold camera at arm length, slightly above eye level',
      'Tilt head toward camera slightly',
      'Angle arm so hand/camera not in shot',
      'Look directly at camera lens',
      'Smile naturally - remember to engage eyes'
    ],
    focusPoints: ['Face', 'Expression', 'Background'],
    flatteningTips: [
      'Arm\'s length naturally creates 50mm equivalent focal length - flattering',
      'Slight downward camera angle minimizes double chin',
      'Shows face and some environment'
    ]
  },
  {
    id: 'selfie-2',
    name: 'Mirror Selfie',
    description: 'Full body reflection in mirror',
    genre: ['self-portrait', 'lifestyle'],
    difficulty: 'beginner',
    spaceRequired: 'minimal',
    tips: [
      'Position in center of frame with tripod behind you',
      'Full body or partial body visible',
      'Room/background reflected shows environment',
      'Natural bathroom or bedroom lighting often works',
      'Angle mirror to capture you and camera position'
    ],
    focusPoints: ['Full body', 'Environment', 'Expression'],
    flatteningTips: [
      'Use wide-angle lens to show more environment',
      'Position off-center for dynamic composition',
      'Good for lifestyle and outfit photography'
    ]
  },
  {
    id: 'selfie-3',
    name: 'Tripod Self-Portrait',
    description: 'Using tripod with timer or wireless trigger',
    genre: ['self-portrait'],
    difficulty: 'intermediate',
    spaceRequired: 'small',
    tips: [
      'Set tripod at eye level or slightly above',
      'Use 2-second or 10-second timer',
      'Wireless trigger or voice activation more precise',
      'Arrange hands naturally',
      'Pose as if photographing someone else',
      'Can do multiple takes easily'
    ],
    focusPoints: ['Expression', 'Posture', 'Eyes'],
    flatteningTips: [
      'More control than arm-length selfie',
      'Can position camera further away for better proportions',
      'Multiple chances to get perfect shot'
    ]
  },

  // LIFESTYLE POSES
  {
    id: 'lifestyle-1',
    name: 'Candid Looking Away',
    description: 'Subject looking away naturally, not at camera',
    genre: ['lifestyle', 'portrait'],
    difficulty: 'beginner',
    spaceRequired: 'small',
    tips: [
      'Look toward window, off to side, or down',
      'Should look natural, not staged',
      'Great for storytelling',
      'Shows fashion/setting clearly',
      'Relaxed, editorial feel'
    ],
    focusPoints: ['Expression', 'Outfit', 'Setting'],
    flatteningTips: [
      'Profile or 3/4 view most flattering',
      'Off-center composition more dynamic',
      'Natural lighting works best'
    ]
  },
  {
    id: 'lifestyle-2',
    name: 'Sitting Pose',
    description: 'Subject seated, relaxed position',
    genre: ['lifestyle', 'portrait'],
    difficulty: 'beginner',
    spaceRequired: 'small',
    tips: [
      'Sit on edge of chair or couch, not fully back',
      'Angle body slightly to side',
      'Feet planted firmly on ground',
      'Lean slightly forward for engaged look',
      'One leg can cross or tuck under'
    ],
    focusPoints: ['Posture', 'Expression', 'Comfort'],
    flatteningTips: [
      'Leaning forward appears more engaged',
      'Seated pose hides legs - good for full-length concerns',
      'Creates intimate, approachable feeling'
    ]
  },
  {
    id: 'lifestyle-3',
    name: 'Hands-in-Hair Pose',
    description: 'Hand touching hair for casual feel',
    genre: ['lifestyle', 'portrait'],
    difficulty: 'beginner',
    spaceRequired: 'small',
    tips: [
      'Gently run hand through hair or rest hand on head',
      'Creates casual, candid feel',
      'Good for showcasing hair',
      'Gives hands something natural to do',
      'Avoid looking tense'
    ],
    focusPoints: ['Hair', 'Expression', 'Naturalness'],
    flatteningTips: [
      'Raises elbow - creates nice lines',
      'Softens harsh angles of body',
      'Very relatable, non-threatening pose'
    ]
  }
];

// GENRE-SPECIFIC SHOOTING GUIDES
export const GENRE_GUIDES = {
  portrait: {
    description: 'Classic portrait photography focusing on face, expression, and personality',
    idealDistance: '6-8 feet',
    idealLens: '50mm, 85mm, 35mm',
    lightingStyle: 'Soft, directional - key light at 45 degrees with fill',
    poses: 3,
    backgrounds: 'Neutral - white, soft blur, subtle texture',
    spaceFriendly: true,
    tips: [
      'Focus on eyes - they should be sharp',
      'Ensure subject is relaxed and comfortable',
      'Multiple poses and expressions for options',
      'Soft light is most flattering',
      'Engage with subject to get genuine expressions'
    ]
  },
  headshot: {
    description: 'Professional headshots for LinkedIn, acting, professional use',
    idealDistance: '4-5 feet',
    idealLens: '50mm, 85mm',
    lightingStyle: 'Flat, even lighting - ring light or classic three-point',
    poses: 2,
    backgrounds: 'Neutral solid - white, gray, or subtle',
    spaceFriendly: true,
    tips: [
      'Shoulders in frame or slightly out',
      'Formal posture - professional bearing',
      'Neutral or slight smile',
      'Perfect exposure - no shadows on face',
      'Sharp focus on eyes'
    ]
  },
  product: {
    description: 'Product photography for e-commerce, catalogs, or portfolio',
    idealDistance: '2-3 feet (adjustable based on product)',
    idealLens: '50mm macro or standard zoom',
    lightingStyle: 'Even, shadow-free - ring light or clamshell setup',
    poses: 0,
    backgrounds: 'White or neutral seamless backdrop',
    spaceFriendly: true,
    tips: [
      'Show product clearly and completely',
      'Texture and color must be accurate',
      'No harsh shadows',
      'Clean background',
      'Multiple angles for e-commerce'
    ]
  },
  couple: {
    description: 'Engagement, couples, or relationship photography',
    idealDistance: '5-8 feet',
    idealLens: '35mm, 50mm',
    lightingStyle: 'Soft, flattering - directional with good fill',
    poses: 4,
    backgrounds: 'Interesting but not distracting',
    spaceFriendly: false,
    tips: [
      'Show physical connection and chemistry',
      'Equal lighting for both people',
      'Varied poses - close and apart',
      'Capture genuine interaction',
      'Show both people\'s faces clearly'
    ]
  },
  lifestyle: {
    description: 'Candid, natural photography showing personality and lifestyle',
    idealDistance: '3-8 feet',
    idealLens: '35mm, 50mm',
    lightingStyle: 'Natural, mixed - available light with subtle fill',
    poses: 5,
    backgrounds: 'Environmental - shows setting and context',
    spaceFriendly: true,
    tips: [
      'Capture natural moments and interactions',
      'Background tells story',
      'Mix candid and posed shots',
      'Show subject\'s authentic personality',
      'Relax poses - should feel natural'
    ]
  }
};

// SMALL SPACE POSE RECOMMENDATIONS
export const SMALL_SPACE_POSES = [
  {
    poseName: 'Sitting Poses',
    reason: 'Don\'t require standing space',
    examples: ['Sitting on chair', 'Sitting on floor', 'On couch'],
    benefit: 'Full-length control in limited floor space'
  },
  {
    poseName: 'Seated Across Furniture',
    reason: 'Use existing apartment furniture',
    examples: ['Chair back', 'Couch edge', 'Bed edge'],
    benefit: 'Natural support, looks comfortable, requires no extra props'
  },
  {
    poseName: 'Against Wall',
    reason: 'Minimal depth needed',
    examples: ['Back to wall', 'Leaning pose', 'Standing casual'],
    benefit: 'Can shoot in hallway or corner'
  },
  {
    poseName: 'Hands-Focused Poses',
    reason: 'Good for product and detail shots',
    examples: ['Holding items', 'Hand gestures', 'Detail crops'],
    benefit: 'No full body needed, works in tight spaces'
  },
  {
    poseName: 'Profile/Side Poses',
    reason: 'Takes less horizontal space',
    examples: ['Profile portrait', 'Looking at product', 'Seated side angle'],
    benefit: 'Can position perpendicular to depth constraints'
  }
];
