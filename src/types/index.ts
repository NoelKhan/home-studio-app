// Canon 550D Equipment Types
export interface Camera {
  model: string;
  megapixels: number;
  sensor: string;
  isoRange: string;
  shutterSpeed: string;
  maxAperture: string;
  weight: number;
  features: string[];
}

export interface Lens {
  name: string;
  focalLength: string;
  maxAperture: string;
  minFocusDistance: number;
  weight: number;
  compatibility: string[];
  useCase: string;
  price: string;
  recommendation: boolean;
}

export interface Equipment {
  camera: Camera;
  lenses: Lens[];
  accessories: Accessory[];
}

export interface Accessory {
  name: string;
  category: 'lighting' | 'support' | 'modifier' | 'storage' | 'other';
  description: string;
  essential: boolean;
  spaceRequired: 'minimal' | 'small' | 'medium';
  price: string;
}

// Portfolio Planning Types
export interface ShootPlan {
  id: string;
  title: string;
  genre: ShootGenre;
  date: Date;
  background: Background;
  lighting: LightingSetup;
  poses: Pose[];
  notes: string;
  equipment: string[];
  spaceConstraints: SpaceConstraint;
}

export type ShootGenre = 'portrait' | 'headshot' | 'product' | 'lifestyle' | 'couple' | 'self-portrait';

export interface Background {
  type: 'physical' | 'virtual' | 'natural';
  name: string;
  diy: boolean;
  materials?: string[];
  cost?: string;
  dimensions?: string;
  description: string;
  spaceRequired: 'minimal' | 'small' | 'medium';
}

export interface LightingSetup {
  name: string;
  style: 'natural' | 'one-light' | 'two-light' | 'three-light' | 'ring-light';
  equipment: string[];
  placement: LightPlacement[];
  intensity: number; // 1-10 scale
  colorTemperature: string;
  modifiers: string[];
  difficulty: 'easy' | 'moderate' | 'advanced';
  description: string;
  spaceRequired: 'minimal' | 'small' | 'medium';
}

export interface LightPlacement {
  position: string;
  distance: string;
  angle: string;
  notes?: string;
}

export interface Pose {
  id: string;
  name: string;
  description: string;
  genre: ShootGenre[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  spaceRequired: 'minimal' | 'small' | 'medium';
  tips: string[];
  flatteningTips?: string[];
  focusPoints?: string[];
  image?: string; // placeholder for pose reference image
}

export interface SpaceConstraint {
  apartmentSize: 'studio' | 'one-bed' | 'two-bed' | 'larger';
  ceilingHeight: 'low' | 'standard' | 'high';
  availableLength: number; // in feet
  availableWidth: number; // in feet
  naturalLight: 'good' | 'moderate' | 'poor';
  soundSensitivity: boolean;
  description: string;
}

// Settings and Preferences
export interface UserProfile {
  camera: Camera;
  equipment: string[];
  spaceConstraints: SpaceConstraint;
  preferredGenres: ShootGenre[];
}
