import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lens Guide | Home Studio Guide',
  description: 'Understanding focal lengths, apertures, and which lenses to buy first.',
};

export default function LensGuidePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Lens Guide</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">Focal Length Basics</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-lg mb-2">Wide (10-35mm)</h3>
                <p className="text-sm text-gray-400">Landscapes, architecture, real estate. Exaggerates distance. Distorts faces up close.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-lg mb-2">Standard (35-70mm)</h3>
                <p className="text-sm text-gray-400">Street, documentary, general use. 50mm is closest to human eye. Flattering for portraits at 50mm+.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-lg mb-2">Telephoto (70-200mm+)</h3>
                <p className="text-sm text-gray-400">Portraits, sports, wildlife. Compresses background. Creates beautiful bokeh. Heavy.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">The Holy Trinity (Pro Zooms)</h2>
            <ul className="space-y-2 text-gray-300">
              <li><strong className="text-white">16-35mm f/2.8</strong> — Wide angle zoom for landscapes & events.</li>
              <li><strong className="text-white">24-70mm f/2.8</strong> — The workhorse. Weddings, portraits, everything.</li>
              <li><strong className="text-white">70-200mm f/2.8</strong> — Telephoto for sports, ceremonies, headshots.</li>
            </ul>
          </section>

          <section className="bg-green-900/30 border border-green-500/50 p-4 rounded">
            <h3 className="font-bold text-green-300 mb-2">Budget Starter Kit</h3>
            <p className="text-gray-300 text-sm">
              Skip the kit lens. Buy a <strong>50mm f/1.8</strong> ($100-200). It&apos;s sharp, has great low-light performance, and forces you to learn composition by moving your feet.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
