'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function PrintExportPage() {
  const [selectedOutput, setSelectedOutput] = useState('print');

  const outputTypes = [
    { id: 'print', name: 'Print', icon: '🖨️' },
    { id: 'web', name: 'Web/Social', icon: '🌐' },
    { id: 'client', name: 'Client Delivery', icon: '📦' }
  ];

  const printSizes = [
    { size: '4x6"', pixels: '1200x1800', megapixels: '2.2 MP', use: 'Wallets, small prints' },
    { size: '5x7"', pixels: '1500x2100', megapixels: '3.2 MP', use: 'Small frames' },
    { size: '8x10"', pixels: '2400x3000', megapixels: '7.2 MP', use: 'Standard frames' },
    { size: '11x14"', pixels: '3300x4200', megapixels: '13.9 MP', use: 'Large frames' },
    { size: '16x20"', pixels: '4800x6000', megapixels: '28.8 MP', use: 'Statement pieces' },
    { size: '20x30"', pixels: '6000x9000', megapixels: '54 MP', use: 'Gallery prints' },
    { size: '24x36"', pixels: '7200x10800', megapixels: '77.8 MP', use: 'Large format (may need upscale)' }
  ];

  const canon550dCoverage = {
    megapixels: '18 MP (5184 x 3456)',
    maxPrint: '17.3" x 11.5" at 300 PPI native',
    withUpscale: 'Up to 24x36" with quality upscaling software',
    note: 'Viewing distance matters - larger prints viewed from farther need less PPI'
  };

  const paperTypes = [
    { type: 'Glossy', finish: 'High shine, saturated colors', best: 'Vibrant images, color-critical work', avoid: 'Fingerprints visible, glare issues' },
    { type: 'Matte', finish: 'No shine, soft look', best: 'B&W, fine art, portraits', avoid: 'Less color pop than glossy' },
    { type: 'Luster/Pearl', finish: 'Slight sheen, middle ground', best: 'Most versatile, portraits, events', avoid: 'Jack of all trades' },
    { type: 'Canvas', finish: 'Textured, wrapped edges', best: 'Wall art, gallery look', avoid: 'Fine detail may be lost' },
    { type: 'Metallic', finish: 'Shimmery, 3D effect', best: 'Dramatic images, vibrant colors', avoid: 'Expensive, not for all images' },
    { type: 'Fine Art', finish: 'Cotton rag, archival', best: 'Gallery prints, long-term display', avoid: 'Most expensive option' }
  ];

  const colorManagement = [
    { step: 'Calibrate Monitor', detail: 'Use hardware calibrator (Spyder, i1Display) monthly', importance: 'Critical' },
    { step: 'Use Correct Profile', detail: 'sRGB for web, Adobe RGB for print, print lab profile for soft proofing', importance: 'Critical' },
    { step: 'Soft Proof', detail: 'Preview how image will look printed before ordering', importance: 'Important' },
    { step: 'Gamut Warning', detail: 'Check for colors outside printable range', importance: 'Important' },
    { step: 'Test Prints', detail: 'Order small test before large/expensive prints', importance: 'Recommended' }
  ];

  const socialMediaSpecs = [
    { platform: 'Instagram Feed', ratio: '1:1, 4:5, 1.91:1', size: '1080x1080 (square)', maxFile: '30MB' },
    { platform: 'Instagram Stories', ratio: '9:16', size: '1080x1920', maxFile: '30MB' },
    { platform: 'Facebook', ratio: '1.91:1 to 1:1', size: '1200x630 (link), 2048x2048 (photo)', maxFile: '30MB' },
    { platform: 'Twitter/X', ratio: '16:9, 2:1', size: '1200x675 or 1600x900', maxFile: '5MB (15MB GIF)' },
    { platform: 'LinkedIn', ratio: '1.91:1', size: '1200x627', maxFile: '5MB' },
    { platform: 'Pinterest', ratio: '2:3', size: '1000x1500', maxFile: '20MB' },
    { platform: 'Website/Blog', ratio: 'Various', size: '2048px long edge max', maxFile: 'Under 500KB ideal' }
  ];

  const webExportSettings = [
    { setting: 'Format', recommendation: 'JPEG for photos, PNG for graphics/transparency, WebP for modern browsers' },
    { setting: 'Quality', recommendation: '80-85% JPEG (diminishing returns above 85%)' },
    { setting: 'Color Space', recommendation: 'Always sRGB for web consistency' },
    { setting: 'Resolution', recommendation: '72 PPI (web ignores this, only pixels matter)' },
    { setting: 'Sharpening', recommendation: 'Output sharpening for screen at standard amount' },
    { setting: 'Metadata', recommendation: 'Strip EXIF for privacy, keep copyright' },
    { setting: 'File Size', recommendation: 'Under 500KB for fast loading, 200KB ideal' }
  ];

  const clientDeliveryOptions = [
    { method: 'Online Gallery', platforms: 'Pixieset, Pic-Time, ShootProof', pros: 'Client selects, easy ordering, professional', cons: 'Monthly cost' },
    { method: 'Cloud Storage', platforms: 'Google Drive, Dropbox, WeTransfer', pros: 'Simple, often free, large files OK', cons: 'Less professional presentation' },
    { method: 'USB Drive', platforms: 'Physical delivery', pros: 'Tangible, keepsake, no internet needed', cons: 'Shipping cost, can be lost' },
    { method: 'Download Link', platforms: 'WeTransfer, Dropbox, self-hosted', pros: 'Fast, temporary access, tracking', cons: 'Links expire' }
  ];

  const clientDeliveryFormats = [
    { type: 'High Resolution', format: 'JPEG 300 PPI', size: 'Full resolution', use: 'Printing, archives' },
    { type: 'Web Resolution', format: 'JPEG 72 PPI', size: '2048px long edge', use: 'Social media, email' },
    { type: 'Social Media Ready', format: 'JPEG 1:1 + 4:5 crops', size: '1080px', use: 'Instagram-ready' },
    { type: 'Print-Ready', format: 'TIFF or high JPEG', size: 'Specific dimensions', use: 'Direct to printer' }
  ];

  const namingConventions = [
    { style: 'Date-based', example: '2024-01-15_ClientName_001.jpg', use: 'Easy sorting, client delivery' },
    { style: 'Event-based', example: 'SmithWedding_Ceremony_001.jpg', use: 'Wedding/event photographers' },
    { style: 'Descriptive', example: 'Portrait_StudioA_Flash_001.jpg', use: 'Portfolio organization' },
    { style: 'Simple', example: 'IMG_001_web.jpg, IMG_001_print.jpg', use: 'Multiple versions of same image' }
  ];

  const printServices = [
    { name: 'Bay Photo', type: 'Professional lab', quality: '⭐⭐⭐⭐⭐', notes: 'Top quality, pro pricing' },
    { name: 'WHCC', type: 'Professional lab', quality: '⭐⭐⭐⭐⭐', notes: 'Wide product range' },
    { name: 'Mpix', type: 'Consumer+', quality: '⭐⭐⭐⭐', notes: 'Great quality, reasonable price' },
    { name: 'Nations Photo Lab', type: 'Professional', quality: '⭐⭐⭐⭐⭐', notes: 'Excellent prints, fast turnaround' },
    { name: 'Costco', type: 'Consumer', quality: '⭐⭐⭐', notes: 'Budget option, inconsistent' },
    { name: 'Shutterfly', type: 'Consumer', quality: '⭐⭐⭐', notes: 'Products OK, print quality varies' }
  ];

  const backupStrategy = [
    { location: 'Primary', what: 'Working drive (SSD/HDD)', example: 'Internal or fast external SSD' },
    { location: 'Backup 1', what: 'Local backup drive', example: 'External HDD, Time Machine' },
    { location: 'Backup 2', what: 'Cloud backup', example: 'Backblaze, Google One, iCloud' },
    { location: 'Archive', what: 'Long-term storage', example: 'Offline drive, updated annually' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📤 Print & Export Guide</h1>
        <p className="text-gray-400 mb-8">Prepare your images for any output destination</p>

        {/* Output Type Selector */}
        <div className="flex gap-3 mb-8">
          {outputTypes.map(type => (
            <button
              key={type.id}
              onClick={() => setSelectedOutput(type.id)}
              className={`px-6 py-4 rounded-xl transition-all ${
                selectedOutput === type.id
                  ? 'bg-green-600 ring-2 ring-green-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <span className="text-2xl mr-2">{type.icon}</span>
              <span className="font-medium">{type.name}</span>
            </button>
          ))}
        </div>

        {/* Print Section */}
        {selectedOutput === 'print' && (
          <>
            {/* Print Sizes */}
            <h2 className="text-2xl font-bold mb-4">📐 Print Sizes & Resolution Requirements</h2>
            <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
              <table className="w-full text-sm">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left">Size</th>
                    <th className="px-4 py-3 text-left">Pixels (300 PPI)</th>
                    <th className="px-4 py-3 text-left">Min MP</th>
                    <th className="px-4 py-3 text-left">Typical Use</th>
                    <th className="px-4 py-3 text-left">550D?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {printSizes.map((row, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 font-medium">{row.size}</td>
                      <td className="px-4 py-3 font-mono text-blue-400">{row.pixels}</td>
                      <td className="px-4 py-3">{row.megapixels}</td>
                      <td className="px-4 py-3 text-gray-400">{row.use}</td>
                      <td className="px-4 py-3">
                        {parseFloat(row.megapixels) <= 18 ? (
                          <span className="text-green-400">✓</span>
                        ) : (
                          <span className="text-yellow-400">Upscale</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Canon 550D Print Capability */}
            <div className="bg-blue-900/30 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-blue-400 mb-3">📷 Canon 550D Print Capability</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-400">Resolution:</span>
                  <span className="ml-2 font-mono">{canon550dCoverage.megapixels}</span>
                </div>
                <div>
                  <span className="text-gray-400">Max Native Print:</span>
                  <span className="ml-2">{canon550dCoverage.maxPrint}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-gray-400">With Upscaling:</span>
                  <span className="ml-2">{canon550dCoverage.withUpscale}</span>
                </div>
              </div>
              <p className="text-sm text-yellow-400 mt-3">💡 {canon550dCoverage.note}</p>
            </div>

            {/* Paper Types */}
            <h2 className="text-2xl font-bold mb-4">📄 Paper Types</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {paperTypes.map((paper, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4">
                  <h3 className="font-semibold text-green-400 mb-2">{paper.type}</h3>
                  <p className="text-sm text-gray-400 mb-2">{paper.finish}</p>
                  <p className="text-sm text-green-400/80 mb-1">✓ {paper.best}</p>
                  <p className="text-sm text-red-400/80">✗ {paper.avoid}</p>
                </div>
              ))}
            </div>

            {/* Color Management */}
            <h2 className="text-2xl font-bold mb-4">🎨 Color Management</h2>
            <div className="bg-gray-800 rounded-xl p-6 mb-8">
              <div className="space-y-4">
                {colorManagement.map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className={`px-2 py-0.5 rounded text-xs ${
                      step.importance === 'Critical' ? 'bg-red-900 text-red-400' :
                      step.importance === 'Important' ? 'bg-yellow-900 text-yellow-400' :
                      'bg-gray-700 text-gray-400'
                    }`}>{step.importance}</span>
                    <div>
                      <div className="font-semibold">{step.step}</div>
                      <div className="text-sm text-gray-400">{step.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Print Services */}
            <h2 className="text-2xl font-bold mb-4">🏪 Print Services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {printServices.map((service, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{service.name}</h3>
                    <span className="text-xs px-2 py-0.5 bg-gray-700 rounded">{service.type}</span>
                  </div>
                  <div className="text-sm mb-1">{service.quality}</div>
                  <p className="text-sm text-gray-400">{service.notes}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Web Section */}
        {selectedOutput === 'web' && (
          <>
            {/* Social Media Specs */}
            <h2 className="text-2xl font-bold mb-4">📱 Social Media Specifications</h2>
            <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
              <table className="w-full text-sm">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left">Platform</th>
                    <th className="px-4 py-3 text-left">Aspect Ratio</th>
                    <th className="px-4 py-3 text-left">Recommended Size</th>
                    <th className="px-4 py-3 text-left">Max File</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {socialMediaSpecs.map((spec, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 font-medium">{spec.platform}</td>
                      <td className="px-4 py-3 text-gray-400">{spec.ratio}</td>
                      <td className="px-4 py-3 font-mono text-blue-400">{spec.size}</td>
                      <td className="px-4 py-3">{spec.maxFile}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Web Export Settings */}
            <h2 className="text-2xl font-bold mb-4">⚙️ Web Export Best Practices</h2>
            <div className="bg-gray-800 rounded-xl p-6 mb-8">
              <div className="space-y-4">
                {webExportSettings.map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <span className="font-semibold text-blue-400 sm:w-32">{item.setting}</span>
                    <span className="text-gray-300">{item.recommendation}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Client Delivery Section */}
        {selectedOutput === 'client' && (
          <>
            {/* Delivery Options */}
            <h2 className="text-2xl font-bold mb-4">📦 Delivery Methods</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {clientDeliveryOptions.map((option, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4">
                  <h3 className="font-semibold text-purple-400 mb-2">{option.method}</h3>
                  <p className="text-sm text-gray-400 mb-2">{option.platforms}</p>
                  <p className="text-sm text-green-400/80">✓ {option.pros}</p>
                  <p className="text-sm text-red-400/80">✗ {option.cons}</p>
                </div>
              ))}
            </div>

            {/* File Formats */}
            <h2 className="text-2xl font-bold mb-4">📁 Delivery Formats</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {clientDeliveryFormats.map((format, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4">
                  <h3 className="font-semibold text-green-400">{format.type}</h3>
                  <div className="text-sm text-gray-400 mt-2">
                    <div>Format: {format.format}</div>
                    <div>Size: {format.size}</div>
                    <div className="text-blue-400 mt-1">{format.use}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Naming Conventions */}
            <h2 className="text-2xl font-bold mb-4">📝 File Naming</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {namingConventions.map((conv, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4">
                  <h3 className="font-semibold">{conv.style}</h3>
                  <code className="text-sm text-blue-400 block mt-1">{conv.example}</code>
                  <p className="text-sm text-gray-400 mt-2">{conv.use}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Backup Strategy - Always Show */}
        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💾 3-2-1 Backup Strategy</h2>
          <p className="text-gray-400 mb-4">3 copies, 2 different media types, 1 offsite</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {backupStrategy.map((backup, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <div className="font-semibold text-orange-400">{backup.location}</div>
                <div className="text-sm">{backup.what}</div>
                <div className="text-xs text-gray-400 mt-1">{backup.example}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
