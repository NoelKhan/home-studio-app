'use client';

import { useState } from 'react';

interface PoseImageProps {
  poseName: string;
  genre: string;
  className?: string;
}

// Placeholder images using gradient backgrounds with pose indicators
const poseColors: Record<string, string> = {
  portrait: 'from-blue-600 to-blue-800',
  headshot: 'from-purple-600 to-purple-800',
  couple: 'from-pink-600 to-pink-800',
  'self-portrait': 'from-amber-600 to-amber-800',
  lifestyle: 'from-green-600 to-green-800',
  product: 'from-cyan-600 to-cyan-800',
};

const poseIcons: Record<string, string> = {
  'Classic Headshot': '👤',
  'Over-Shoulder Look': '🔄',
  'Profile Shot': '👤',
  '3/4 View': '📐',
  'Chin-Down Dramatic': '🎭',
  'Face-to-Face Intimate': '💑',
  'Back-to-Back': '🔙',
  'Product Straight-On': '📦',
  'Product 45-Degree': '📐',
  'Arms-Extended Selfie': '🤳',
  'Mirror Selfie': '🪞',
  'Tripod Self-Portrait': '📷',
  'Candid Lifestyle': '📸',
  'Sitting Casual': '🪑',
  'Hands-in-Hair Pose': '💇',
};

export default function PoseImage({ poseName, genre, className = '' }: PoseImageProps) {
  const [imageError, setImageError] = useState(false);
  
  const colorClass = poseColors[genre] || 'from-slate-600 to-slate-800';
  const icon = poseIcons[poseName] || '📷';

  // Try to load actual image, fallback to placeholder
  const imageSrc = `/images/poses/${poseName.toLowerCase().replace(/\s+/g, '-')}.jpg`;

  if (imageError) {
    return (
      <div 
        className={`bg-gradient-to-br ${colorClass} rounded-lg flex flex-col items-center justify-center ${className}`}
        style={{ minHeight: '200px' }}
      >
        <span className="text-5xl mb-2">{icon}</span>
        <span className="text-white text-sm font-medium text-center px-2">{poseName}</span>
        <span className="text-white text-xs opacity-70 mt-1 capitalize">{genre}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`} style={{ minHeight: '200px' }}>
      <img
        src={imageSrc}
        alt={`${poseName} pose reference`}
        className="w-full h-full object-cover"
        onError={() => setImageError(true)}
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
        <span className="text-white text-sm font-medium">{poseName}</span>
      </div>
    </div>
  );
}
