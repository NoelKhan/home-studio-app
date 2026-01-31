'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DIYHacksPage() {
  const hacks = [
    {
      category: 'Lighting',
      items: [
        {
          title: 'DIY Softbox',
          difficulty: 'Easy',
          cost: '$5-15',
          materials: ['Cardboard box', 'White fabric/shower curtain', 'Aluminum foil', 'Desk lamp'],
          steps: [
            'Cut one side off a cardboard box',
            'Line inside with aluminum foil (shiny side out)',
            'Stretch white fabric over the open side',
            'Insert desk lamp through small hole in back',
            'Position 2-3 feet from subject'
          ],
          tip: 'The bigger the box, the softer the light'
        },
        {
          title: 'Ring Light Alternative',
          difficulty: 'Easy',
          cost: '$10-20',
          materials: ['LED strip lights', 'Embroidery hoop (12-14")', 'Diffusion material'],
          steps: [
            'Wrap LED strip around embroidery hoop',
            'Secure with tape or zip ties',
            'Cover with diffusion material',
            'Mount on tripod or light stand',
            'Power with USB adapter'
          ],
          tip: 'Great for beauty shots and catchlights'
        },
        {
          title: 'Natural Light Reflector',
          difficulty: 'Easy',
          cost: '$0-5',
          materials: ['Large cardboard', 'Aluminum foil', 'White foam board'],
          steps: [
            'Cover cardboard with aluminum foil for harsh fill',
            'Use white foam board for soft fill',
            'Black foam board for negative fill (subtracting light)',
            'Position opposite your light source',
            'Adjust distance to control fill intensity'
          ],
          tip: 'Car windshield sunshades work great too!'
        },
        {
          title: 'Gobo / Light Blocker',
          difficulty: 'Easy',
          cost: '$0-5',
          materials: ['Black foam board', 'Cardboard', 'Gaffer tape'],
          steps: [
            'Cut black material to desired shape',
            'Create flags, cutters, and fingers',
            'Use to block unwanted light',
            'Create shadows and contrast',
            'Attach to stands with clips'
          ],
          tip: 'Essential for controlling spill and creating mood'
        }
      ]
    },
    {
      category: 'Backgrounds',
      items: [
        {
          title: 'Seamless Paper Alternative',
          difficulty: 'Easy',
          cost: '$5-15',
          materials: ['King-size bed sheet', 'Curtain rod or PVC pipe', 'Command hooks'],
          steps: [
            'Iron sheet to remove wrinkles',
            'Hang from curtain rod',
            'Let fabric flow onto floor',
            'Pull taut to minimize creases',
            'Steam any remaining wrinkles'
          ],
          tip: 'Grey sheets work for almost everything'
        },
        {
          title: 'Bokeh Background',
          difficulty: 'Medium',
          cost: '$0-10',
          materials: ['Christmas lights', 'Black fabric', 'Extension cords'],
          steps: [
            'String lights on black background',
            'Position subject 6+ feet in front',
            'Use wide aperture (f/1.8-2.8)',
            'Focus on subject, lights will blur',
            'Adjust light density for effect'
          ],
          tip: 'Different colored lights create different moods'
        },
        {
          title: 'Textured Background',
          difficulty: 'Easy',
          cost: '$10-30',
          materials: ['Wooden boards', 'Paint samples', 'Sponges/rags'],
          steps: [
            'Get sample boards from hardware store',
            'Apply base coat',
            'Sponge or rag on texture layers',
            'Let dry between coats',
            'Seal with matte finish'
          ],
          tip: 'Great for flat lay and product photography'
        }
      ]
    },
    {
      category: 'Camera Gear',
      items: [
        {
          title: 'Lens Hood',
          difficulty: 'Easy',
          cost: '$0-2',
          materials: ['Black cardstock', 'Scissors', 'Tape'],
          steps: [
            'Cut cardstock to lens diameter + 2"',
            'Roll into cone shape',
            'Tape securely around lens',
            'Extend 2-3 inches past lens',
            'Check for vignetting'
          ],
          tip: 'Prevents lens flare and protects front element'
        },
        {
          title: 'DIY Tripod Weight',
          difficulty: 'Easy',
          cost: '$0-5',
          materials: ['Mesh bag or old sock', 'Dry rice or beans', 'Carabiner'],
          steps: [
            'Fill bag with 3-5 lbs of rice',
            'Tie securely',
            'Attach carabiner to hook on tripod center column',
            'Hang weight for stability',
            'Add more weight for windy conditions'
          ],
          tip: 'Dramatically improves tripod stability'
        },
        {
          title: 'Flash Diffuser',
          difficulty: 'Easy',
          cost: '$0-5',
          materials: ['White plastic container', 'Rubber band', 'Scissors'],
          steps: [
            'Cut bottom off plastic container',
            'Size opening to fit flash head',
            'Attach with rubber band',
            'Point flash up and bounce',
            'Creates softer light'
          ],
          tip: 'Film canisters work for pop-up flash'
        },
        {
          title: 'Cable Release Alternative',
          difficulty: 'Easy',
          cost: '$0',
          materials: ['Canon 550D self-timer', 'Tripod'],
          steps: [
            'Set camera to 2-second or 10-second timer',
            'Press shutter and step away',
            'Use Mirror Lock-up for long exposures',
            'Or use Canon EOS Utility software',
            'Tethered shooting via USB'
          ],
          tip: 'Eliminates camera shake during exposure'
        }
      ]
    },
    {
      category: 'Props & Tools',
      items: [
        {
          title: 'C-Stand Alternative',
          difficulty: 'Medium',
          cost: '$10-20',
          materials: ['PVC pipes', 'Connectors', 'Sandbags'],
          steps: [
            'Build T-shaped base with PVC',
            'Add vertical pole with adjustable joints',
            'Create boom arm attachment',
            'Weigh down base with sandbags',
            'Use clips to hold modifiers'
          ],
          tip: 'Not as sturdy as real C-stand but functional'
        },
        {
          title: 'Beauty Dish Effect',
          difficulty: 'Medium',
          cost: '$5-15',
          materials: ['Metal bowl', 'Small mirror/CD', 'Speedlight'],
          steps: [
            'Drill hole in center of bowl',
            'Attach mirror/CD as deflector',
            'Position in front of flash',
            'Light hits deflector, bounces into bowl',
            'Creates characteristic wrap-around light'
          ],
          tip: 'Paint inside white for softer light'
        },
        {
          title: 'Macro Rail',
          difficulty: 'Medium',
          cost: '$5-10',
          materials: ['Drawer slide', 'Wood base', 'Quick release plate'],
          steps: [
            'Mount drawer slide on wood base',
            'Attach QR plate to sliding portion',
            'Creates smooth forward/back motion',
            'Essential for focus stacking',
            'Use with macro lens or extension tubes'
          ],
          tip: 'Mark measurements for repeatability'
        },
        {
          title: 'Product Turntable',
          difficulty: 'Easy',
          cost: '$5-15',
          materials: ['Lazy Susan', 'White foam board', 'Protractor marks'],
          steps: [
            'Get lazy Susan from kitchen store',
            'Cover with white foam board',
            'Add degree marks around edge',
            'Rotate for 360° product shots',
            'Keep camera locked on tripod'
          ],
          tip: 'Consistent rotation = better animations'
        }
      ]
    },
    {
      category: 'Creative Effects',
      items: [
        {
          title: 'Prism Photography',
          difficulty: 'Easy',
          cost: '$5-15',
          materials: ['Glass prism', 'Crystal', 'CD case'],
          steps: [
            'Hold prism close to lens edge',
            'Create rainbow flares and reflections',
            'Rotate for different effects',
            'Combine with wide aperture',
            'Creates dreamy, artistic images'
          ],
          tip: 'Old camera filters work too'
        },
        {
          title: 'Freelensing',
          difficulty: 'Medium',
          cost: '$0',
          materials: ['Detachable lens', 'Steady hands'],
          steps: [
            'Remove lens from camera body',
            'Hold lens slightly away from mount',
            'Tilt for selective focus effect',
            'Creates tilt-shift look for free',
            'Watch for dust entering camera!'
          ],
          tip: 'Use in clean environment only'
        },
        {
          title: 'DIY Gel Filters',
          difficulty: 'Easy',
          cost: '$0-5',
          materials: ['Colored cellophane', 'Rubber bands', 'Flash'],
          steps: [
            'Cut cellophane to flash size',
            'Attach with rubber bands',
            'Layer for deeper colors',
            'Create color mixing effects',
            'Use for creative lighting'
          ],
          tip: 'Report covers from office supply work great'
        },
        {
          title: 'Shaped Bokeh',
          difficulty: 'Easy',
          cost: '$0-2',
          materials: ['Black cardstock', 'Lens cap', 'Scissors'],
          steps: [
            'Trace lens diameter on cardstock',
            'Cut out circle',
            'Cut shape in center (heart, star, etc.)',
            'Attach to front of lens',
            'Background lights become shapes'
          ],
          tip: 'Keep shape small (under 1cm) for best effect'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">DIY Hacks & Tricks</h1>
        <p className="text-gray-400 mb-8">Budget-friendly solutions for your home studio</p>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {hacks.map(cat => (
            <div key={cat.category} className="bg-gray-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400">{cat.items.length}</div>
              <div className="text-sm text-gray-400">{cat.category}</div>
            </div>
          ))}
        </div>

        {/* Hacks by Category */}
        {hacks.map(category => (
          <div key={category.category} className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              {category.category === 'Lighting' && '💡'}
              {category.category === 'Backgrounds' && '🎨'}
              {category.category === 'Camera Gear' && '📷'}
              {category.category === 'Props & Tools' && '🔧'}
              {category.category === 'Creative Effects' && '✨'}
              {category.category}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {category.items.map((hack, idx) => (
                <div key={idx} className="bg-gray-800 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-yellow-400">{hack.title}</h3>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded text-xs ${
                        hack.difficulty === 'Easy' ? 'bg-green-600' : 
                        hack.difficulty === 'Medium' ? 'bg-yellow-600' : 'bg-red-600'
                      }`}>
                        {hack.difficulty}
                      </span>
                      <span className="px-2 py-1 bg-blue-600 rounded text-xs">
                        {hack.cost}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-400 mb-2">Materials:</h4>
                    <div className="flex flex-wrap gap-1">
                      {hack.materials.map((mat, i) => (
                        <span key={i} className="bg-gray-700 px-2 py-1 rounded text-xs">
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-400 mb-2">Steps:</h4>
                    <ol className="list-decimal list-inside space-y-1 text-sm">
                      {hack.steps.map((step, i) => (
                        <li key={i} className="text-gray-300">{step}</li>
                      ))}
                    </ol>
                  </div>
                  
                  <div className="bg-yellow-900/30 rounded p-3">
                    <span className="text-yellow-400 text-sm">💡 Pro Tip: </span>
                    <span className="text-sm text-gray-300">{hack.tip}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Shopping List Generator */}
        <div className="bg-gray-800 rounded-lg p-6 mt-8">
          <h2 className="text-xl font-bold mb-4">🛒 Budget Build Shopping List</h2>
          <p className="text-gray-400 mb-4">Essential items to build these DIY solutions:</p>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Dollar Store</h3>
              <ul className="text-sm space-y-1 text-gray-300">
                <li>• White foam boards</li>
                <li>• Black poster boards</li>
                <li>• Aluminum foil</li>
                <li>• Plastic containers</li>
                <li>• Rubber bands</li>
                <li>• Shower curtain (white)</li>
              </ul>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Hardware Store</h3>
              <ul className="text-sm space-y-1 text-gray-300">
                <li>• PVC pipes & connectors</li>
                <li>• Paint samples</li>
                <li>• Clamps</li>
                <li>• Drawer slides</li>
                <li>• Lazy Susan</li>
                <li>• LED strip lights</li>
              </ul>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Amazon/eBay</h3>
              <ul className="text-sm space-y-1 text-gray-300">
                <li>• Glass prism ($5-10)</li>
                <li>• Colored cellophane</li>
                <li>• Crystal ball lens</li>
                <li>• Embroidery hoops</li>
                <li>• Sandbags</li>
                <li>• Spring clamps</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
