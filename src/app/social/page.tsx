'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

interface SocialFormat {
  name: string;
  platform: string;
  width: number;
  height: number;
  aspectRatio: string;
  description: string;
}

const SOCIAL_FORMATS: SocialFormat[] = [
  // Instagram
  { name: 'Instagram Square', platform: 'Instagram', width: 1080, height: 1080, aspectRatio: '1:1', description: 'Feed post, classic format' },
  { name: 'Instagram Portrait', platform: 'Instagram', width: 1080, height: 1350, aspectRatio: '4:5', description: 'Feed post, takes more screen space' },
  { name: 'Instagram Story/Reel', platform: 'Instagram', width: 1080, height: 1920, aspectRatio: '9:16', description: 'Stories and Reels' },
  { name: 'Instagram Landscape', platform: 'Instagram', width: 1080, height: 566, aspectRatio: '1.91:1', description: 'Wide feed posts' },
  
  // LinkedIn
  { name: 'LinkedIn Profile Photo', platform: 'LinkedIn', width: 400, height: 400, aspectRatio: '1:1', description: 'Minimum 400×400' },
  { name: 'LinkedIn Banner', platform: 'LinkedIn', width: 1584, height: 396, aspectRatio: '4:1', description: 'Profile background' },
  { name: 'LinkedIn Post', platform: 'LinkedIn', width: 1200, height: 627, aspectRatio: '1.91:1', description: 'Shared image post' },
  { name: 'LinkedIn Article', platform: 'LinkedIn', width: 1280, height: 720, aspectRatio: '16:9', description: 'Article cover image' },
  
  // Facebook
  { name: 'Facebook Profile', platform: 'Facebook', width: 170, height: 170, aspectRatio: '1:1', description: 'Profile picture' },
  { name: 'Facebook Cover', platform: 'Facebook', width: 820, height: 312, aspectRatio: '2.63:1', description: 'Cover photo' },
  { name: 'Facebook Post', platform: 'Facebook', width: 1200, height: 630, aspectRatio: '1.91:1', description: 'Shared image' },
  { name: 'Facebook Story', platform: 'Facebook', width: 1080, height: 1920, aspectRatio: '9:16', description: 'Full screen story' },
  
  // Twitter/X
  { name: 'Twitter Profile', platform: 'Twitter/X', width: 400, height: 400, aspectRatio: '1:1', description: 'Profile picture' },
  { name: 'Twitter Header', platform: 'Twitter/X', width: 1500, height: 500, aspectRatio: '3:1', description: 'Profile header' },
  { name: 'Twitter Post', platform: 'Twitter/X', width: 1200, height: 675, aspectRatio: '16:9', description: 'In-stream photo' },
  
  // YouTube
  { name: 'YouTube Thumbnail', platform: 'YouTube', width: 1280, height: 720, aspectRatio: '16:9', description: 'Video thumbnail' },
  { name: 'YouTube Channel Art', platform: 'YouTube', width: 2560, height: 1440, aspectRatio: '16:9', description: 'Channel banner' },
  
  // TikTok
  { name: 'TikTok Video', platform: 'TikTok', width: 1080, height: 1920, aspectRatio: '9:16', description: 'Standard TikTok' },
  
  // Pinterest
  { name: 'Pinterest Pin', platform: 'Pinterest', width: 1000, height: 1500, aspectRatio: '2:3', description: 'Optimal pin size' },
];

const PLATFORMS = [...new Set(SOCIAL_FORMATS.map(f => f.platform))];

export default function SocialPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  const filteredFormats = selectedPlatform 
    ? SOCIAL_FORMATS.filter(f => f.platform === selectedPlatform)
    : SOCIAL_FORMATS;

  const copyDimensions = (format: SocialFormat) => {
    navigator.clipboard.writeText(`${format.width}x${format.height}`);
    setCopiedFormat(format.name);
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      'Instagram': 'from-purple-600 to-pink-500',
      'LinkedIn': 'from-blue-700 to-blue-500',
      'Facebook': 'from-blue-600 to-blue-400',
      'Twitter/X': 'from-gray-700 to-gray-500',
      'YouTube': 'from-red-600 to-red-400',
      'TikTok': 'from-black to-gray-700',
      'Pinterest': 'from-red-700 to-red-500',
    };
    return colors[platform] || 'from-gray-600 to-gray-400';
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">📱 Social Media Templates</h1>
        <p className="text-gray-400 mb-8">Optimal image dimensions for each platform</p>

        {/* Platform Filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          <button
            onClick={() => setSelectedPlatform(null)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              !selectedPlatform ? 'bg-white text-gray-900' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            All Platforms
          </button>
          {PLATFORMS.map(platform => (
            <button
              key={platform}
              onClick={() => setSelectedPlatform(platform)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedPlatform === platform 
                  ? `bg-gradient-to-r ${getPlatformColor(platform)} text-white` 
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {platform}
            </button>
          ))}
        </div>

        {/* Format Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredFormats.map(format => (
            <div key={format.name} className="bg-gray-800 rounded-xl overflow-hidden">
              {/* Visual Preview */}
              <div className={`bg-gradient-to-br ${getPlatformColor(format.platform)} p-4 relative`}>
                <div className="flex items-center justify-center h-24">
                  <div 
                    className="bg-white/20 border-2 border-white/40 rounded flex items-center justify-center text-xs font-mono"
                    style={{
                      width: Math.min(format.width / 15, 120),
                      height: Math.min(format.height / 15, 80),
                      maxWidth: '100%',
                      maxHeight: '80px'
                    }}
                  >
                    {format.aspectRatio}
                  </div>
                </div>
                <span className="absolute top-2 right-2 bg-black/30 px-2 py-1 rounded text-xs">
                  {format.platform}
                </span>
              </div>
              
              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold mb-1">{format.name}</h3>
                <p className="text-sm text-gray-400 mb-3">{format.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="font-mono text-sm">
                    <span className="text-blue-400">{format.width}</span>
                    <span className="text-gray-500"> × </span>
                    <span className="text-green-400">{format.height}</span>
                    <span className="text-gray-500 text-xs ml-2">px</span>
                  </div>
                  <button
                    onClick={() => copyDimensions(format)}
                    className="text-sm px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded transition-colors"
                  >
                    {copiedFormat === format.name ? '✓ Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">💡 Export Tips for Canon 550D</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="font-medium text-blue-400 mb-2">From Lightroom/Photoshop</h3>
              <ol className="text-sm text-gray-400 space-y-1 list-decimal list-inside">
                <li>Use Export with custom dimensions</li>
                <li>Set width to target, height auto (constrain)</li>
                <li>Quality: 80-90% for web</li>
                <li>Color space: sRGB for web</li>
              </ol>
            </div>
            <div>
              <h3 className="font-medium text-green-400 mb-2">Quick Crop Guide</h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Your 18MP gives plenty of room to crop</li>
                <li>• Export larger, let platform resize</li>
                <li>• Keep originals at full resolution</li>
                <li>• Use &quot;Save for Web&quot; for optimized files</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Aspect Ratio Reference */}
        <div className="mt-6 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">📐 Common Aspect Ratios</h2>
          <div className="grid gap-3 md:grid-cols-4">
            {[
              { ratio: '1:1', use: 'Square posts, profiles', crop: 'Center crop from 3:2' },
              { ratio: '4:5', use: 'Instagram portrait', crop: 'Slight crop from 3:2' },
              { ratio: '16:9', use: 'Video, YouTube', crop: 'Top/bottom crop from 3:2' },
              { ratio: '9:16', use: 'Stories, TikTok', crop: 'Heavy side crop or composite' },
            ].map(item => (
              <div key={item.ratio} className="bg-gray-700 rounded-lg p-3">
                <p className="font-mono font-bold text-lg">{item.ratio}</p>
                <p className="text-sm text-gray-400">{item.use}</p>
                <p className="text-xs text-gray-500 mt-1">{item.crop}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Note: Canon 550D shoots in 3:2 aspect ratio (5184×3456 pixels)
          </p>
        </div>
      </div>
    </main>
  );
}
