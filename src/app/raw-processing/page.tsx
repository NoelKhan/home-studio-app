'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function RawProcessingPage() {
  const [activeTab, setActiveTab] = useState('basics');

  const rawVsJpeg = [
    { aspect: 'File Size', raw: '~25MB per image', jpeg: '~5-8MB per image' },
    { aspect: 'Dynamic Range', raw: '12-14 stops', jpeg: '8-10 stops' },
    { aspect: 'White Balance', raw: 'Fully adjustable', jpeg: 'Limited adjustment' },
    { aspect: 'Exposure Recovery', raw: '±3 stops easily', jpeg: '±1 stop max' },
    { aspect: 'Color Depth', raw: '14-bit (16,384 levels)', jpeg: '8-bit (256 levels)' },
    { aspect: 'Processing', raw: 'Required', jpeg: 'Ready to share' },
    { aspect: 'Editing Flexibility', raw: 'Maximum', jpeg: 'Limited' },
    { aspect: 'Storage Needed', raw: 'More', jpeg: 'Less' },
  ];

  const canon550dRaw = {
    format: 'CR2 (Canon RAW version 2)',
    resolution: '5184 x 3456 pixels (18 MP)',
    bitDepth: '14-bit',
    fileSize: '~25MB average',
    colorSpace: 'Camera native (converted in software)',
    compatibility: [
      'Adobe Camera Raw / Lightroom',
      'Canon Digital Photo Professional (DPP)',
      'Capture One',
      'DxO PhotoLab',
      'darktable (free)',
      'RawTherapee (free)'
    ]
  };

  const workflowSteps = [
    {
      step: 'Import & Cull',
      description: 'Import RAW files, rate and reject images',
      tips: ['Use star ratings (1-5)', 'Flag rejects for deletion', 'Create collection of keepers']
    },
    {
      step: 'White Balance',
      description: 'Correct color temperature and tint',
      tips: ['Use eyedropper on neutral gray', 'Match temperature to scene', 'Adjust tint for green/magenta']
    },
    {
      step: 'Exposure',
      description: 'Set overall brightness',
      tips: ['Watch histogram for clipping', 'Expose for highlights, recover shadows', 'Use exposure slider for global adjustment']
    },
    {
      step: 'Highlights & Shadows',
      description: 'Recover detail in bright and dark areas',
      tips: ['Pull highlights before pushing exposure', 'Open shadows carefully (adds noise)', 'Watch for HDR look']
    },
    {
      step: 'Contrast & Clarity',
      description: 'Add punch and midtone contrast',
      tips: ['Clarity affects midtones', 'Too much clarity = crunchy look', 'Negative clarity = dreamy/soft']
    },
    {
      step: 'Color',
      description: 'Adjust vibrance, saturation, HSL',
      tips: ['Vibrance is smarter than saturation', 'HSL for targeted color control', 'Calibration panel for film looks']
    },
    {
      step: 'Detail',
      description: 'Sharpening and noise reduction',
      tips: ['Sharpen at 100% view', 'Luminance noise first, then color', 'Don\'t over-sharpen']
    },
    {
      step: 'Export',
      description: 'Save for intended use',
      tips: ['JPEG for web/social', 'TIFF for print/archive', 'Apply output sharpening']
    }
  ];

  const softwareComparison = [
    {
      name: 'Adobe Lightroom',
      price: '$10/mo',
      pros: ['Industry standard', 'Great organization', 'Cloud sync', 'Huge community'],
      cons: ['Subscription only', 'Can be slow', 'Resource heavy'],
      best: 'Most photographers'
    },
    {
      name: 'Capture One',
      price: '$24/mo or $299',
      pros: ['Superior color tools', 'Tethering', 'Sessions/catalogs', 'Canon colors'],
      cons: ['Expensive', 'Steeper learning curve', 'Heavy'],
      best: 'Professionals, studio work'
    },
    {
      name: 'darktable',
      price: 'Free',
      pros: ['Free & open source', 'Powerful', 'Cross-platform', 'Active development'],
      cons: ['Learning curve', 'Less intuitive', 'Fewer tutorials'],
      best: 'Budget-conscious, Linux users'
    },
    {
      name: 'RawTherapee',
      price: 'Free',
      pros: ['Free', 'Powerful detail tools', 'Batch processing', 'Non-destructive'],
      cons: ['No organization', 'Complex interface', 'Standalone only'],
      best: 'Technical users, batch work'
    },
    {
      name: 'Canon DPP',
      price: 'Free (with camera)',
      pros: ['Free from Canon', 'Native CR2 support', 'Picture styles', 'Simple'],
      cons: ['Basic features', 'No organization', 'Windows/Mac only'],
      best: 'Beginners, Canon-specific features'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">RAW Processing Guide</h1>
        <p className="text-gray-400 mb-8">Get the most from your Canon 550D RAW files</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['basics', 'workflow', 'software', '550d-specific'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded whitespace-nowrap capitalize ${
                activeTab === tab ? 'bg-yellow-600' : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {tab.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Basics Tab */}
        {activeTab === 'basics' && (
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">What is RAW?</h2>
              <p className="text-gray-300 mb-4">
                RAW files contain minimally processed data directly from the camera sensor. 
                Think of it as a digital negative - it captures all the information the sensor recorded, 
                giving you maximum flexibility in post-processing.
              </p>
              <p className="text-gray-300">
                The Canon 550D shoots in <strong>CR2 format</strong> - Canon&apos;s proprietary RAW format. 
                These files must be processed in software before sharing, but offer far more 
                editing flexibility than JPEG.
              </p>
            </div>

            {/* RAW vs JPEG */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">RAW vs JPEG Comparison</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-2 px-3">Aspect</th>
                      <th className="text-left py-2 px-3 text-green-400">RAW</th>
                      <th className="text-left py-2 px-3 text-blue-400">JPEG</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rawVsJpeg.map((row, idx) => (
                      <tr key={idx} className="border-b border-gray-700/50">
                        <td className="py-2 px-3 font-semibold">{row.aspect}</td>
                        <td className="py-2 px-3">{row.raw}</td>
                        <td className="py-2 px-3">{row.jpeg}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* When to Shoot RAW */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-900/30 rounded-lg p-5">
                <h3 className="font-bold text-green-400 mb-3">✓ Shoot RAW When</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Important/paid shoots</li>
                  <li>• Difficult lighting conditions</li>
                  <li>• Planning to edit extensively</li>
                  <li>• Mixed lighting (need WB flexibility)</li>
                  <li>• High contrast scenes</li>
                  <li>• Learning photography</li>
                </ul>
              </div>
              <div className="bg-blue-900/30 rounded-lg p-5">
                <h3 className="font-bold text-blue-400 mb-3">📷 JPEG is OK When</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Quick sharing, social media</li>
                  <li>• Limited storage space</li>
                  <li>• Casual/family snapshots</li>
                  <li>• Good lighting, no editing needed</li>
                  <li>• High volume events (memory constraints)</li>
                  <li>• Time-critical delivery</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Workflow Tab */}
        {activeTab === 'workflow' && (
          <div className="space-y-4">
            {workflowSteps.map((item, idx) => (
              <div key={idx} className="bg-gray-800 rounded-lg p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-yellow-600 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                    {idx + 1}
                  </span>
                  <h3 className="text-lg font-bold">{item.step}</h3>
                </div>
                <p className="text-gray-300 mb-3">{item.description}</p>
                <div className="bg-gray-700 rounded p-3">
                  <div className="text-xs text-gray-400 mb-2">Tips:</div>
                  <ul className="grid md:grid-cols-3 gap-2 text-sm">
                    {item.tips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-yellow-400">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Software Tab */}
        {activeTab === 'software' && (
          <div className="space-y-4">
            {softwareComparison.map((sw, idx) => (
              <div key={idx} className="bg-gray-800 rounded-lg p-5">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold">{sw.name}</h3>
                  <span className="bg-green-600 px-3 py-1 rounded text-sm">{sw.price}</span>
                </div>
                <div className="grid md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <div className="text-xs text-green-400 mb-1">Pros</div>
                    <ul className="text-sm space-y-1">
                      {sw.pros.map((p, i) => <li key={i}>+ {p}</li>)}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs text-red-400 mb-1">Cons</div>
                    <ul className="text-sm space-y-1">
                      {sw.cons.map((c, i) => <li key={i}>- {c}</li>)}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs text-blue-400 mb-1">Best For</div>
                    <p className="text-sm">{sw.best}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 550D Specific Tab */}
        {activeTab === '550d-specific' && (
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Canon 550D RAW Specifications</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between py-2 border-b border-gray-700">
                    <span className="text-gray-400">Format</span>
                    <span className="font-semibold">{canon550dRaw.format}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-700">
                    <span className="text-gray-400">Resolution</span>
                    <span>{canon550dRaw.resolution}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-700">
                    <span className="text-gray-400">Bit Depth</span>
                    <span>{canon550dRaw.bitDepth}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-400">File Size</span>
                    <span>{canon550dRaw.fileSize}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Compatible Software</h3>
                  <ul className="space-y-1 text-sm">
                    {canon550dRaw.compatibility.map((sw, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-green-400">✓</span>
                        {sw}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">550D RAW Settings</h2>
              <div className="space-y-4">
                <div className="bg-gray-700 rounded p-4">
                  <h3 className="font-semibold text-yellow-400 mb-2">Enable RAW</h3>
                  <p className="text-sm text-gray-300">Menu → Quality → Select RAW or RAW+JPEG</p>
                </div>
                <div className="bg-gray-700 rounded p-4">
                  <h3 className="font-semibold text-yellow-400 mb-2">RAW+JPEG Option</h3>
                  <p className="text-sm text-gray-300">
                    Shoots both formats simultaneously. JPEG for quick sharing, RAW for editing. 
                    Uses more card space but offers flexibility.
                  </p>
                </div>
                <div className="bg-gray-700 rounded p-4">
                  <h3 className="font-semibold text-yellow-400 mb-2">Storage Calculation</h3>
                  <p className="text-sm text-gray-300">
                    32GB card ≈ 1,200 RAW images or ≈ 550 RAW+JPEG pairs
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-900/30 to-red-900/30 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">⚠️ 550D RAW Limitations</h2>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-orange-400">!</span>
                  <span>No in-camera RAW processing (need computer)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400">!</span>
                  <span>Slower continuous shooting when shooting RAW (buffer fills quickly)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400">!</span>
                  <span>High ISO RAW still shows noise (but more recoverable than JPEG)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400">!</span>
                  <span>CR2 files require compatible software to view</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
