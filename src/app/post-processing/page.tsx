'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function PostProcessingPage() {
  const [workflow, setWorkflow] = useState('portrait');

  const workflows = {
    portrait: {
      name: 'Portrait Editing',
      steps: [
        { title: 'Import & Cull', desc: 'Select best shots, reject bad ones', tool: 'Lightroom' },
        { title: 'Basic Corrections', desc: 'Exposure, white balance, contrast', values: '+0.5 EV, warm by 200K, +10 contrast' },
        { title: 'Skin Toning', desc: 'HSL: Orange hue -5, Saturation -10, Luminance +10', tool: 'Lightroom HSL panel' },
        { title: 'Skin Retouching', desc: 'Spot removal, frequency separation for smooth skin', tool: 'Photoshop' },
        { title: 'Eyes & Teeth', desc: 'Brighten eyes, whiten teeth subtly', values: 'Dodge +15 on eyes, Hue shift teeth' },
        { title: 'Final Polish', desc: 'Sharpen, add vignette, color grade', values: 'Clarity +10, Vignette -15' }
      ]
    },
    landscape: {
      name: 'Landscape Editing',
      steps: [
        { title: 'Lens Corrections', desc: 'Enable profile corrections, remove distortion', tool: 'Lightroom' },
        { title: 'Exposure & Tone', desc: 'Recover highlights, lift shadows', values: 'Highlights -50, Shadows +30' },
        { title: 'Sky Enhancement', desc: 'Graduated filter on sky, boost blues', values: 'Exposure -0.5, Saturation +20 on sky' },
        { title: 'Foreground Pop', desc: 'Radial filter on foreground, add clarity', values: 'Clarity +20, Vibrance +15' },
        { title: 'Color Grading', desc: 'Split toning or color grading', values: 'Warm highlights, cool shadows' },
        { title: 'Sharpening', desc: 'Detail panel, mask to avoid sky', values: 'Amount 60, Radius 1, Masking 70' }
      ]
    },
    wedding: {
      name: 'Wedding Editing',
      steps: [
        { title: 'Batch Color Correct', desc: 'Apply preset for consistent look', tool: 'Lightroom preset' },
        { title: 'Sync Settings', desc: 'Select similar photos, sync adjustments', tool: 'Auto Sync in Lightroom' },
        { title: 'White Balance Fix', desc: 'Match all ceremony photos', values: 'Use dropper on dress' },
        { title: 'Key Moments', desc: 'Edit hero shots individually with care', tool: 'Photoshop for perfect shots' },
        { title: 'Detail Shots', desc: 'Rings, dress, shoes get extra attention', values: 'More contrast, clarity' },
        { title: 'Export', desc: 'Full res + web gallery versions', values: 'JPEG Q95, sRGB, 2500px long edge' }
      ]
    },
    product: {
      name: 'Product Photography',
      steps: [
        { title: 'Background Removal', desc: 'Select subject, remove or replace background', tool: 'Photoshop Select Subject' },
        { title: 'Color Accuracy', desc: 'Match product colors exactly', values: 'Use color checker reference' },
        { title: 'Clean Up', desc: 'Remove dust, scratches, reflections', tool: 'Clone stamp, healing brush' },
        { title: 'Add Shadows', desc: 'Natural shadow or reflection for realism', tool: 'Layer styles or manual painting' },
        { title: 'Sharpen Product', desc: 'Crisp edges, clear details', values: 'Smart Sharpen, Amount 150%' },
        { title: 'Final Export', desc: 'White background, correct dimensions', values: 'PNG or JPEG, exact pixel specs' }
      ]
    },
    hdr: {
      name: 'HDR Merging',
      steps: [
        { title: 'Select Brackets', desc: 'Choose 3-7 bracketed exposures', tool: 'Lightroom' },
        { title: 'Merge to HDR', desc: 'Photo > Photo Merge > HDR', values: 'Auto align, Auto tone' },
        { title: 'Tone Mapping', desc: 'Recover all detail from shadows to highlights', values: 'Highlights -100, Shadows +100' },
        { title: 'Natural Look', desc: 'Avoid over-processed HDR look', values: 'Clarity max +30, Vibrance over Saturation' },
        { title: 'Selective Edits', desc: 'Brushes for sky, foreground separately', tool: 'Adjustment brushes' },
        { title: 'Final Grade', desc: 'Overall color mood and style', values: 'Split toning for mood' }
      ]
    }
  };

  const selected = workflows[workflow as keyof typeof workflows];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Post-Processing Workflows 🎨</h1>
        <p className="text-gray-400 mb-8">Professional editing step-by-step</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {Object.entries(workflows).map(([key, val]) => (
            <button key={key} onClick={() => setWorkflow(key)} className={`px-5 py-3 rounded-lg capitalize ${workflow === key ? 'bg-pink-600' : 'bg-gray-800 hover:bg-gray-700'}`}>
              {val.name}
            </button>
          ))}
        </div>

        <div className="bg-gradient-to-r from-pink-900/20 to-purple-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-2">{selected.name} Workflow</h2>
          <p className="text-gray-400">Follow these steps for professional results</p>
        </div>

        <div className="space-y-4">
          {selected.steps.map((step, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-6 hover:bg-gray-750 transition">
              <div className="flex items-start gap-4">
                <div className="bg-pink-600 rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-300 mb-2">{step.desc}</p>
                  {step.tool && <div className="text-sm text-blue-400">🛠️ Tool: {step.tool}</div>}
                  {step.values && <div className="text-sm text-green-400 mt-1">📊 Settings: {step.values}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Essential Software</h3>
            <ul className="space-y-2 text-sm">
              <li>✅ <strong>Lightroom</strong> - Batch editing, organization</li>
              <li>✅ <strong>Photoshop</strong> - Advanced retouching</li>
              <li>✅ <strong>Capture One</strong> - Professional alternative</li>
              <li>✅ <strong>Luminar Neo</strong> - AI-powered editing</li>
              <li>✅ <strong>DxO PhotoLab</strong> - Best noise reduction</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Quick Shortcuts</h3>
            <ul className="space-y-2 text-sm font-mono">
              <li><strong>Cmd+Shift+E</strong> - Export</li>
              <li><strong>Y</strong> - Before/After</li>
              <li><strong>J</strong> - Spot removal</li>
              <li><strong>K</strong> - Adjustment brush</li>
              <li><strong>Cmd+Shift+C/V</strong> - Copy/paste settings</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Common Mistakes</h3>
            <ul className="space-y-2 text-sm">
              <li>❌ Over-sharpening (halos, artifacts)</li>
              <li>❌ Too much clarity (crunchy look)</li>
              <li>❌ Oversaturated colors (fake)</li>
              <li>❌ Heavy vignettes (obvious)</li>
              <li>❌ Not culling enough (keep best only)</li>
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold mb-4">Pro Tips for Faster Editing</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <ul className="space-y-2">
              <li>💡 <strong>Create Presets</strong> - Save time on similar shoots</li>
              <li>💡 <strong>Use Collections</strong> - Organize by project, client, or shoot</li>
              <li>💡 <strong>Smart Previews</strong> - Edit without original files</li>
              <li>💡 <strong>Batch Export</strong> - Export multiple sizes at once</li>
            </ul>
            <ul className="space-y-2">
              <li>💡 <strong>Keyboard Shortcuts</strong> - Learn 10-15 most-used</li>
              <li>💡 <strong>Calibrate Monitor</strong> - Accurate colors essential</li>
              <li>💡 <strong>Backup Catalogs</strong> - Never lose edits</li>
              <li>💡 <strong>Edit on Large Screen</strong> - See details better</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
