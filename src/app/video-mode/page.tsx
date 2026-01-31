'use client';

import { useState } from 'react';

type VideoMode = 'standard' | 'slowmo' | 'timelapse' | 'hyperlapse' | 'cinematic';

interface VideoSettings {
  fps: number;
  resolution: string;
  shutter: string;
  iso: string;
  codec: string;
  bitrate: string;
}

interface ModeData {
  name: string;
  icon: string;
  description: string;
  settings: VideoSettings;
  tips: string[];
  gear: string[];
  examples: string[];
}

const videoModes: Record<VideoMode, ModeData> = {
  standard: {
    name: '🎥 Standard Video',
    icon: '▶️',
    description: 'Normal video recording for vlogs, interviews, events, and general content',
    settings: {
      fps: 24,
      resolution: '4K (3840x2160)',
      shutter: '1/48s (180° rule)',
      iso: 'Auto (100-1600)',
      codec: 'H.264 / H.265',
      bitrate: '100-200 Mbps'
    },
    tips: [
      'Use 24fps for cinematic look, 30fps for broadcast, 60fps for smooth action',
      '180° shutter rule: Shutter speed = 2 × frame rate (24fps → 1/48s)',
      'Use ND filter in bright light to maintain 180° rule',
      'Record in LOG profile for maximum color grading flexibility',
      'Always record audio separately with external mic for best quality',
      'Shoot in 4K even if delivering in 1080p (allows cropping/stabilization)'
    ],
    gear: [
      'Camera with 4K capability',
      'Fast SD card (V30 or higher)',
      'External microphone (shotgun or lavalier)',
      'ND filter set (ND4, ND8, ND16, ND64)',
      'Gimbal or tripod for stabilization',
      'Monitor or screen hood for outdoor shooting'
    ],
    examples: [
      'YouTube videos: 24-30fps, 4K, cinematic look',
      'Interviews: 24fps, shallow depth of field, controlled lighting',
      'Events: 60fps for flexibility in slow motion',
      'Product reviews: 24fps, manual focus for precise shots'
    ]
  },
  
  slowmo: {
    name: '🐌 Slow Motion',
    icon: '⏱️',
    description: 'High frame rate capture for dramatic slow-motion effects',
    settings: {
      fps: 120,
      resolution: '1080p (1920x1080)',
      shutter: '1/240s minimum',
      iso: 'Auto (100-3200)',
      codec: 'H.264 High Profile',
      bitrate: '200-400 Mbps'
    },
    tips: [
      'Higher FPS = smoother slow motion (60fps = 2.5x, 120fps = 5x, 240fps = 10x)',
      'Resolution drops at high FPS (most cameras: 1080p @ 120fps, 720p @ 240fps)',
      'Use LOTS of light - high FPS needs fast shutter, requires more light',
      'Plan shots carefully - storage fills up quickly at high FPS',
      'Shutter speed must be at least 2x frame rate (120fps → 1/240s minimum)',
      'Shoot test clips first - action might be too fast or too slow'
    ],
    gear: [
      'Camera with high FPS mode (120fps+)',
      'VERY fast SD card (V60 or V90)',
      'Powerful LED lights (high FPS needs bright light)',
      'Tripod or monopod (handheld shake amplified in slow-mo)',
      'Fast lens (f/1.4-f/2.8) to gather more light',
      'Reflectors to boost natural light'
    ],
    examples: [
      'Action sports: 240fps for jumps, tricks, impacts',
      'Product shots: 120fps for liquid pours, splashes',
      'Wildlife: 120fps for birds in flight, animal movement',
      'Cinematic b-roll: 60-120fps for dreamy, flowing shots',
      'Science demos: 240fps+ for explosions, reactions'
    ]
  },
  
  timelapse: {
    name: '⏩ Time-Lapse',
    icon: '📸',
    description: 'Sequence of still images played as video to show slow changes over time',
    settings: {
      fps: 24,
      resolution: '4K+ (6K/8K if available)',
      shutter: '1-2 seconds',
      iso: 'Manual (100-400)',
      codec: 'Image sequence (JPEG/RAW)',
      bitrate: 'N/A (rendered later)'
    },
    tips: [
      'Interval formula: (Event duration) ÷ (Desired video length × FPS)',
      'Example: 1-hour sunset → 10-second video @ 24fps = 240 frames → shoot every 15 seconds',
      'Use Manual mode (M) - lock exposure, white balance, focus',
      'Disable auto settings to avoid flickering (ISO, aperture, WB)',
      'Use intervalometer built into camera or remote trigger',
      'Shoot RAW for maximum editing flexibility',
      'Plan for 2-3x more time than you think you need'
    ],
    gear: [
      'Sturdy tripod (MUST be stable for hours)',
      'Intervalometer or built-in timelapse mode',
      'Large memory card (256GB+ for long timelapses)',
      'Extra batteries or AC adapter',
      'ND filter for daytime long exposures',
      'Camera rain cover for outdoor shoots',
      'Remote monitor to check framing without touching camera'
    ],
    examples: [
      'Clouds moving: 3-10 second intervals, 2-4 hours',
      'Sunset/sunrise: 5-10 second intervals, 1-2 hours',
      'Construction project: 1-5 minute intervals, months',
      'Flowers blooming: 30-60 minute intervals, days/weeks',
      'City traffic: 1-3 second intervals, 30-60 minutes',
      'Startrails: 20-30 second exposures, 1-second interval, 2+ hours'
    ]
  },
  
  hyperlapse: {
    name: '🏃 Hyperlapse',
    icon: '🚶',
    description: 'Time-lapse with camera movement - creates dynamic, flowing motion',
    settings: {
      fps: 24,
      resolution: '4K (needs cropping for stabilization)',
      shutter: '1/50s - 1/100s',
      iso: 'Auto (100-1600)',
      codec: 'H.264 (or image sequence)',
      bitrate: '100 Mbps'
    },
    tips: [
      'Hyperlapse = timelapse + camera movement',
      'Shoot every 5-10 steps for walking hyperlapse',
      'Mark your path with tape/chalk for consistent spacing',
      'Frame subject in same spot each shot (use grid overlay)',
      'Post-processing stabilization is ESSENTIAL (Premiere, After Effects)',
      'Shoot 30-50% more than needed - stabilization crops image',
      'Smoother with motorized slider or gimbal for micro-movements'
    ],
    gear: [
      'Camera with manual controls',
      'Wide-angle lens (16-35mm) for more stabilization room',
      'Tripod (optional - for consistent height)',
      'Measuring tape or pre-marked path',
      'Large memory card',
      'Post-processing software (Premiere Pro, After Effects, LRTimelapse)'
    ],
    examples: [
      'City walking tour: 10 steps per frame, 30-minute walk',
      'Building to building: 20-30 feet per frame, architectural tour',
      'Mountain hike: Every 100 feet, ascent time-lapse',
      'Road trip: Every mile, cross-country journey',
      'Indoor to outdoor: Through doorways, windows, transitions',
      'Around subject: Circular orbit, 360° perspective'
    ]
  },
  
  cinematic: {
    name: '🎬 Cinematic',
    icon: '🎞️',
    description: 'Film-like video with specific settings for that "movie look"',
    settings: {
      fps: 24,
      resolution: '4K (or 6K downsampled)',
      shutter: '1/48s (180° shutter angle)',
      iso: '400-800 (native ISO)',
      codec: 'ProRes 422 HQ / RAW',
      bitrate: '400+ Mbps (10-bit color)'
    },
    tips: [
      '24fps is THE frame rate for cinema (not 30, not 60)',
      '180° shutter rule: Motion blur looks natural (1/48s @ 24fps)',
      'Shoot in LOG or RAW for maximum dynamic range and color grading',
      'Use 2.39:1 or 1.85:1 aspect ratio (add black bars in post)',
      'Manual focus with shallow depth of field (f/1.4 - f/2.8)',
      'Three-point lighting: Key light, fill light, back light',
      'Controlled, motivated camera movement (dolly, slider, gimbal)',
      'Color grade to cinema LUTs (Rec.709, Kodak film looks)'
    ],
    gear: [
      'Full-frame or S35 sensor camera',
      'Cinema lenses or fast primes (f/1.4-f/2.8)',
      'Gimbal (DJI RS3, Ronin) or slider',
      'Follow focus for smooth focus pulls',
      'ND filters (especially variable ND)',
      'Professional lighting (Aputure, Nanlite)',
      'External recorder for ProRes/RAW (Atomos Ninja)',
      'Matte box and lens filters',
      'High-capacity CFexpress cards'
    ],
    examples: [
      'Short films: 24fps, LOG profile, cinema lenses, 2.39:1',
      'Music videos: 24fps base, 60fps for slow-mo sections',
      'Commercials: 24fps, high production value, stylized color',
      'Documentaries: 24fps, natural light, handheld or stabilized',
      'Wedding films: 24fps, 60fps slow-mo, cinematic editing'
    ]
  }
};

export default function VideoModePage() {
  const [selectedMode, setSelectedMode] = useState<VideoMode>('standard');
  const mode = videoModes[selectedMode];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            🎥 Video Recording Modes
          </h1>
          <p className="text-xl text-gray-300">
            Master different video techniques for professional results
          </p>
        </div>

        {/* Mode Selector */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
          {(Object.keys(videoModes) as VideoMode[]).map((key) => (
            <button
              key={key}
              onClick={() => setSelectedMode(key)}
              className={`p-6 rounded-xl transition-all duration-300 ${
                selectedMode === key
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600 shadow-2xl scale-105'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <div className="text-4xl mb-2">{videoModes[key].icon}</div>
              <div className="text-sm font-semibold">
                {videoModes[key].name.replace(/[🎥🐌⏩🏃🎬]/g, '')}
              </div>
            </button>
          ))}
        </div>

        {/* Mode Details */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            {mode.icon} {mode.name}
          </h2>
          <p className="text-lg text-gray-300 mb-8">{mode.description}</p>

          {/* Settings */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-purple-400">⚙️ Recommended Settings</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm text-gray-400 mb-1">Frame Rate</div>
                <div className="text-2xl font-bold">{mode.settings.fps} fps</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm text-gray-400 mb-1">Resolution</div>
                <div className="text-2xl font-bold">{mode.settings.resolution}</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm text-gray-400 mb-1">Shutter Speed</div>
                <div className="text-2xl font-bold">{mode.settings.shutter}</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm text-gray-400 mb-1">ISO</div>
                <div className="text-2xl font-bold">{mode.settings.iso}</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm text-gray-400 mb-1">Codec</div>
                <div className="text-2xl font-bold">{mode.settings.codec}</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm text-gray-400 mb-1">Bitrate</div>
                <div className="text-2xl font-bold">{mode.settings.bitrate}</div>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-green-400">💡 Pro Tips</h3>
            <ul className="space-y-3">
              {mode.tips.map((tip, index) => (
                <li key={index} className="flex gap-3 bg-white/5 rounded-xl p-4">
                  <span className="text-green-400 text-xl">•</span>
                  <span className="text-gray-200">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Essential Gear */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-blue-400">🎒 Essential Gear</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {mode.gear.map((item, index) => (
                <div key={index} className="bg-white/5 rounded-xl p-4 flex items-center gap-3">
                  <span className="text-2xl">📦</span>
                  <span className="text-gray-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Examples */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-yellow-400">🎬 Common Uses</h3>
            <div className="space-y-3">
              {mode.examples.map((example, index) => (
                <div key={index} className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-xl p-4 border border-yellow-500/20">
                  <span className="text-gray-200">{example}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Frame Rate Comparison */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-purple-400">📊 Frame Rate Quick Reference</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="pb-4 pr-4">FPS</th>
                  <th className="pb-4 pr-4">Look</th>
                  <th className="pb-4 pr-4">Best For</th>
                  <th className="pb-4">Slow-Mo Capability</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-white/10">
                  <td className="py-4 pr-4 font-bold text-white">24 fps</td>
                  <td className="py-4 pr-4">Cinematic, film-like</td>
                  <td className="py-4 pr-4">Movies, short films, cinematic content</td>
                  <td className="py-4">None (play at real-time)</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-4 pr-4 font-bold text-white">30 fps</td>
                  <td className="py-4 pr-4">Broadcast standard</td>
                  <td className="py-4 pr-4">TV, news, vlogs, YouTube</td>
                  <td className="py-4">None</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-4 pr-4 font-bold text-white">60 fps</td>
                  <td className="py-4 pr-4">Smooth, realistic</td>
                  <td className="py-4 pr-4">Sports, action, gaming</td>
                  <td className="py-4">2.5x slow-mo @ 24fps</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-4 pr-4 font-bold text-white">120 fps</td>
                  <td className="py-4 pr-4">High-speed capture</td>
                  <td className="py-4 pr-4">Action sports, cinematic slow-mo</td>
                  <td className="py-4">5x slow-mo @ 24fps</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-bold text-white">240 fps</td>
                  <td className="py-4 pr-4">Ultra slow motion</td>
                  <td className="py-4 pr-4">Extreme sports, scientific analysis</td>
                  <td className="py-4">10x slow-mo @ 24fps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
