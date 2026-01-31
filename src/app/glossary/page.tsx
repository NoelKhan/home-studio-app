'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function GlossaryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const glossary = [
    { term: 'Aperture', definition: 'The opening in a lens that controls how much light enters. Measured in f-stops (f/2.8, f/4, f/8). Lower numbers = wider opening = more light & shallower depth of field.', category: 'Exposure' },
    { term: 'APS-C', definition: 'Sensor size used in Canon 550D (22.3 x 14.9mm). Smaller than full-frame, creating a 1.6x crop factor.', category: 'Camera' },
    { term: 'Aspect Ratio', definition: 'The proportional relationship between width and height of an image (3:2, 4:3, 16:9, 1:1).', category: 'Composition' },
    { term: 'Bokeh', definition: 'The aesthetic quality of the out-of-focus areas in an image. Smooth bokeh is often desired for portraits.', category: 'Lens' },
    { term: 'Bracketing', definition: 'Taking multiple shots at different exposures (or focus points) to combine later or ensure proper exposure.', category: 'Technique' },
    { term: 'Burst Mode', definition: 'Continuous shooting mode. Canon 550D shoots ~3.7 fps.', category: 'Camera' },
    { term: 'Chromatic Aberration', definition: 'Color fringing at high-contrast edges, caused by lens not focusing all colors at the same point.', category: 'Lens' },
    { term: 'CMOS', definition: 'Complementary Metal-Oxide Semiconductor. The image sensor type in Canon 550D.', category: 'Camera' },
    { term: 'Crop Factor', definition: 'The ratio of a sensor\'s size to a 35mm full-frame sensor. Canon 550D = 1.6x crop factor.', category: 'Camera' },
    { term: 'Depth of Field (DOF)', definition: 'The range of distance in an image that appears acceptably sharp. Controlled by aperture, distance, and focal length.', category: 'Exposure' },
    { term: 'DSLR', definition: 'Digital Single-Lens Reflex camera. Uses a mirror to direct light to viewfinder.', category: 'Camera' },
    { term: 'Dynamic Range', definition: 'The range of light intensities a camera can capture, from darkest shadows to brightest highlights.', category: 'Camera' },
    { term: 'EF/EF-S', definition: 'Canon lens mounts. EF fits full-frame & crop. EF-S fits crop-sensor only (like 550D).', category: 'Lens' },
    { term: 'EV (Exposure Value)', definition: 'A number representing a combination of shutter speed and aperture. Used to compare exposure settings.', category: 'Exposure' },
    { term: 'Exposure', definition: 'The amount of light reaching the sensor, controlled by aperture, shutter speed, and ISO.', category: 'Exposure' },
    { term: 'Exposure Triangle', definition: 'The relationship between aperture, shutter speed, and ISO that determines exposure.', category: 'Exposure' },
    { term: 'Fill Light', definition: 'Secondary light used to reduce shadows created by the main (key) light.', category: 'Lighting' },
    { term: 'Focal Length', definition: 'Distance between lens and image sensor when focused at infinity. Measured in mm. Determines field of view.', category: 'Lens' },
    { term: 'Focus Peaking', definition: 'Feature highlighting in-focus areas. Not available on 550D but common in newer cameras/Magic Lantern.', category: 'Camera' },
    { term: 'F-Stop', definition: 'Measurement of aperture size. Each stop (f/2.8→f/4→f/5.6) halves the light.', category: 'Exposure' },
    { term: 'Golden Hour', definition: 'The period shortly after sunrise or before sunset with warm, soft, directional light.', category: 'Lighting' },
    { term: 'Histogram', definition: 'Graph showing distribution of tones in an image from shadows (left) to highlights (right).', category: 'Exposure' },
    { term: 'Hot Shoe', definition: 'Mount on top of camera for attaching flash or accessories. Provides electrical contact for TTL.', category: 'Camera' },
    { term: 'ISO', definition: 'Sensor sensitivity to light. Higher ISO = more sensitive but more noise. Canon 550D: 100-6400 (12800 expanded).', category: 'Exposure' },
    { term: 'JPEG', definition: 'Compressed image format. Smaller files, processed in-camera, less editing flexibility than RAW.', category: 'File' },
    { term: 'Kelvin', definition: 'Unit measuring color temperature of light. Daylight ~5500K, tungsten ~3200K, shade ~7000K.', category: 'Lighting' },
    { term: 'Key Light', definition: 'The main light source in a lighting setup, determining overall exposure and shadow direction.', category: 'Lighting' },
    { term: 'Lens Flare', definition: 'Light scattering in lens causing streaks or circles. Sometimes unwanted, sometimes used creatively.', category: 'Lens' },
    { term: 'Live View', definition: 'Using LCD screen instead of viewfinder to compose shots. Required for video on 550D.', category: 'Camera' },
    { term: 'Macro', definition: 'Close-up photography. True macro = 1:1 reproduction ratio (subject same size on sensor as real life).', category: 'Technique' },
    { term: 'Manual Mode (M)', definition: 'Full manual control of aperture, shutter speed, and ISO.', category: 'Exposure' },
    { term: 'Megapixel', definition: 'One million pixels. Canon 550D has 18 megapixels (5184 x 3456 pixels).', category: 'Camera' },
    { term: 'Metering', definition: 'How camera measures light to determine exposure. Modes: Evaluative, Center-weighted, Spot, Partial.', category: 'Exposure' },
    { term: 'Mirror Lock-Up', definition: 'Feature that raises mirror before exposure to reduce vibration. Useful for macro/long exposures.', category: 'Camera' },
    { term: 'Noise', definition: 'Random variations in brightness/color, especially visible at high ISO. Grain-like appearance.', category: 'Camera' },
    { term: 'ND Filter', definition: 'Neutral Density filter. Reduces light without affecting color. Enables longer exposures or wider apertures.', category: 'Accessory' },
    { term: 'Overexposure', definition: 'Too much light hitting sensor. Results in blown highlights (pure white, no detail).', category: 'Exposure' },
    { term: 'Panning', definition: 'Moving camera to follow a moving subject, creating motion blur in background while subject stays sharp.', category: 'Technique' },
    { term: 'Prime Lens', definition: 'Fixed focal length lens (e.g., 50mm). Generally sharper and faster than zooms.', category: 'Lens' },
    { term: 'RAW', definition: 'Uncompressed image format with maximum data. More editing flexibility, larger files than JPEG.', category: 'File' },
    { term: 'Reciprocal Rule', definition: 'Minimum handheld shutter speed = 1/focal length. For 50mm on 550D (80mm equiv): 1/80s or faster.', category: 'Technique' },
    { term: 'Reflector', definition: 'Surface that bounces light onto subject. Common colors: white (soft), silver (bright), gold (warm).', category: 'Lighting' },
    { term: 'Rule of Thirds', definition: 'Compositional guideline placing subjects at intersection of imaginary 3x3 grid lines.', category: 'Composition' },
    { term: 'Shutter Speed', definition: 'How long sensor is exposed to light. Measured in seconds or fractions (1/250, 1/60, 2").', category: 'Exposure' },
    { term: 'Softbox', definition: 'Light modifier that diffuses light for softer shadows. Common in portrait and product photography.', category: 'Lighting' },
    { term: 'Spot Metering', definition: 'Metering mode that measures light from small area (usually center). ~3.8% of frame on 550D.', category: 'Exposure' },
    { term: 'Stop', definition: 'Unit of exposure. One stop = doubling or halving the light.', category: 'Exposure' },
    { term: 'TTL', definition: 'Through-The-Lens metering. Flash automatically adjusts power based on camera metering.', category: 'Lighting' },
    { term: 'Underexposure', definition: 'Too little light hitting sensor. Results in dark, noisy shadows.', category: 'Exposure' },
    { term: 'Vignetting', definition: 'Darkening of image corners. Can be lens defect or intentional creative effect.', category: 'Lens' },
    { term: 'White Balance', definition: 'Adjustment to make whites appear neutral. Compensates for color temperature of light source.', category: 'Camera' },
    { term: 'Zoom Lens', definition: 'Lens with variable focal length (e.g., 18-55mm). More versatile but often slower than primes.', category: 'Lens' },
  ];

  const categories = Array.from(new Set(glossary.map(g => g.category))).sort();
  const letters = Array.from(new Set(glossary.map(g => g.term[0].toUpperCase()))).sort();

  const filteredGlossary = glossary.filter(item => {
    const matchesSearch = item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLetter = !selectedLetter || item.term[0].toUpperCase() === selectedLetter;
    return matchesSearch && matchesLetter;
  });

  const groupedByLetter = filteredGlossary.reduce((acc, item) => {
    const letter = item.term[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(item);
    return acc;
  }, {} as Record<string, typeof glossary>);

  const categoryColors: Record<string, string> = {
    'Exposure': 'bg-yellow-600',
    'Camera': 'bg-blue-600',
    'Lens': 'bg-purple-600',
    'Lighting': 'bg-orange-600',
    'Technique': 'bg-green-600',
    'Composition': 'bg-pink-600',
    'File': 'bg-gray-600',
    'Accessory': 'bg-teal-600'
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Photography Glossary</h1>
        <p className="text-gray-400 mb-8">{glossary.length} terms to help you speak photography</p>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search terms..."
            className="flex-1 bg-gray-800 rounded-lg px-4 py-3"
          />
        </div>

        {/* Letter Navigation */}
        <div className="flex flex-wrap gap-1 mb-6">
          <button
            onClick={() => setSelectedLetter(null)}
            className={`w-8 h-8 rounded flex items-center justify-center text-sm ${
              !selectedLetter ? 'bg-yellow-600' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            All
          </button>
          {letters.map(letter => (
            <button
              key={letter}
              onClick={() => setSelectedLetter(selectedLetter === letter ? null : letter)}
              className={`w-8 h-8 rounded flex items-center justify-center text-sm ${
                selectedLetter === letter ? 'bg-yellow-600' : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>

        {/* Category Legend */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <span key={cat} className={`px-2 py-1 rounded text-xs ${categoryColors[cat] || 'bg-gray-600'}`}>
              {cat}
            </span>
          ))}
        </div>

        {/* Glossary List */}
        <div className="space-y-8">
          {Object.entries(groupedByLetter).sort().map(([letter, terms]) => (
            <div key={letter}>
              <h2 className="text-3xl font-bold text-yellow-400 mb-4 border-b border-gray-700 pb-2">
                {letter}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {terms.map((item, idx) => (
                  <div key={idx} className="bg-gray-800 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg">{item.term}</h3>
                      <span className={`px-2 py-1 rounded text-xs ${categoryColors[item.category] || 'bg-gray-600'}`}>
                        {item.category}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm">{item.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredGlossary.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-400">No terms found matching &quot;{searchTerm}&quot;</p>
          </div>
        )}
      </main>
    </div>
  );
}
