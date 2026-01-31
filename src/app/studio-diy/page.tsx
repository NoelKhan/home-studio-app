import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'DIY Studio Builds | Home Studio Guide',
  description: 'Build professional studio equipment on a budget with these DIY guides.',
};

const diyProjects = [
  {
    title: 'V-Flats (Light Shaper)',
    emoji: '📐',
    description: 'Large foam boards that block, bounce, or shape light. The most versatile studio tool.',
    difficulty: 'Easy',
    cost: '$30-50',
    time: '30 min',
    materials: ['2x 4x8ft foam core boards', 'Gaffer tape', 'Optional: black paint'],
    link: '/studio-diy/v-flats',
    color: 'blue',
  },
  {
    title: 'Seamless Backdrops',
    emoji: '🎭',
    description: 'Create professional backgrounds without buying expensive paper rolls.',
    difficulty: 'Easy',
    cost: '$20-100',
    time: '1-2 hours',
    materials: ['Muslin fabric', 'PVC pipes', 'Stands or wall mounts'],
    link: '/studio-diy/backdrops',
    color: 'purple',
  },
  {
    title: 'Product Photography Table',
    emoji: '📦',
    description: 'A sweep table for seamless product shots with infinity curve.',
    difficulty: 'Medium',
    cost: '$40-80',
    time: '2-3 hours',
    materials: ['Plexiglass or foam', 'PVC frame', 'White background'],
    link: '/studio-diy/product-table',
    color: 'green',
  },
];

const additionalProjects = [
  {
    title: 'DIY Softbox',
    emoji: '💡',
    cost: '$15-25',
    description: 'Cardboard box + white fabric + aluminum foil = soft, diffused light.',
  },
  {
    title: 'Grid/Snoot',
    emoji: '🔦',
    cost: '$5-10',
    description: 'Black straws glued together create a honeycomb grid for focused light.',
  },
  {
    title: 'Beauty Dish',
    emoji: '✨',
    cost: '$20-30',
    description: 'Metal mixing bowl + speedlight mount = punchy fashion lighting.',
  },
  {
    title: 'Gobo Frames',
    emoji: '🖼️',
    cost: '$10-15',
    description: 'Wooden frames with black fabric to block unwanted light spill.',
  },
  {
    title: 'Reflector Panel',
    emoji: '🪞',
    cost: '$10-20',
    description: 'Foam board covered in silver foil, gold fabric, or white paint.',
  },
  {
    title: 'Backdrop Stand',
    emoji: '🏗️',
    cost: '$25-40',
    description: 'PVC pipes create portable, adjustable backdrop support.',
  },
  {
    title: 'Light Table',
    emoji: '🔲',
    cost: '$30-50',
    description: 'Frosted acrylic over lights for even product illumination.',
  },
  {
    title: 'Cyclorama Corner',
    emoji: '🎬',
    cost: '$50-100',
    description: 'Curved corner wall for seamless studio backgrounds.',
  },
];

export default function StudioDIYPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">🛠️ DIY Studio Builds</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Build professional studio equipment on a budget. Most projects use hardware store materials and basic tools.
          </p>
        </div>

        {/* Cost Savings Banner */}
        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 border border-green-500/30 rounded-xl p-6 mb-12">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold text-green-400">💰 Save Hundreds</h2>
              <p className="text-gray-300">Pro V-Flats cost $200+. DIY version: under $50 with same results.</p>
            </div>
            <div className="flex gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-red-400 line-through">$800+</div>
                <div className="text-sm text-gray-400">Store Bought</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">~$150</div>
                <div className="text-sm text-gray-400">DIY Total</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Projects */}
        <h2 className="text-2xl font-bold mb-6">📋 Featured Build Guides</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {diyProjects.map((project) => (
            <Link key={project.title} href={project.link}>
              <div className={`bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-${project.color}-500/50 transition-all hover:transform hover:scale-[1.02] h-full`}>
                <div className="text-5xl mb-4">{project.emoji}</div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`px-2 py-1 rounded text-xs ${
                    project.difficulty === 'Easy' ? 'bg-green-900/50 text-green-400' :
                    project.difficulty === 'Medium' ? 'bg-yellow-900/50 text-yellow-400' :
                    'bg-red-900/50 text-red-400'
                  }`}>
                    {project.difficulty}
                  </span>
                  <span className="px-2 py-1 rounded text-xs bg-blue-900/50 text-blue-400">
                    {project.cost}
                  </span>
                  <span className="px-2 py-1 rounded text-xs bg-purple-900/50 text-purple-400">
                    ⏱️ {project.time}
                  </span>
                </div>

                <div className="border-t border-slate-700 pt-4">
                  <h4 className="text-xs font-semibold text-gray-500 mb-2">MATERIALS</h4>
                  <ul className="text-xs text-gray-400 space-y-1">
                    {project.materials.map((m, i) => (
                      <li key={i}>• {m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick DIY Ideas */}
        <h2 className="text-2xl font-bold mb-6">⚡ Quick DIY Projects</h2>
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {additionalProjects.map((project) => (
            <div key={project.title} className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{project.emoji}</span>
                <div>
                  <h3 className="font-semibold text-sm">{project.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">{project.description}</p>
                  <span className="text-xs text-green-400 mt-2 block">{project.cost}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tools Needed */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-12">
          <h2 className="text-xl font-bold mb-4">🧰 Basic Tools Needed</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Cutting</h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Utility knife</li>
                <li>• Straight edge/ruler</li>
                <li>• Self-healing cutting mat</li>
              </ul>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Joining</h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Gaffer tape (not duct!)</li>
                <li>• Hot glue gun</li>
                <li>• Velcro strips</li>
              </ul>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Construction</h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• PVC pipe cutter</li>
                <li>• Drill (optional)</li>
                <li>• Measuring tape</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Material Sources */}
        <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-6 border border-blue-500/30">
          <h2 className="text-xl font-bold mb-4">🛒 Where to Buy Materials</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-blue-400 mb-2">Hardware Stores</h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Home Depot / Lowes - PVC, foam board, plywood</li>
                <li>• Foam core boards (4x8 sheets)</li>
                <li>• Paint, adhesives, brackets</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-purple-400 mb-2">Fabric & Craft</h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Jo-Ann / Michaels - Muslin, canvas, velvet</li>
                <li>• Dollar stores for foam core, posterboard</li>
                <li>• Amazon for specialty items</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Pro Tips */}
        <div className="mt-12 bg-amber-900/20 border border-amber-500/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 text-amber-400">💡 Pro Tips</h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-300">
            <div className="flex gap-3">
              <span className="text-amber-500">•</span>
              <p><strong>Start Simple:</strong> V-Flats alone can handle 80% of studio lighting scenarios.</p>
            </div>
            <div className="flex gap-3">
              <span className="text-amber-500">•</span>
              <p><strong>Test Before Building:</strong> Mock up with cardboard before committing to final materials.</p>
            </div>
            <div className="flex gap-3">
              <span className="text-amber-500">•</span>
              <p><strong>Think Storage:</strong> Design builds to fold flat or disassemble for apartment living.</p>
            </div>
            <div className="flex gap-3">
              <span className="text-amber-500">•</span>
              <p><strong>Iterate:</strong> Your first build teaches you; version 2 will be better.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
