import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Landscape Photography | Home Studio Guide',
  description: 'Capturing epic vistas, golden hour, and natural beauty.',
};

export default function LandscapePhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Landscape Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-green-400">The Golden Hours</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 p-4 rounded border border-orange-500/30">
                <h3 className="font-bold text-orange-300">Golden Hour</h3>
                <p className="text-sm text-gray-300">1 hour after sunrise / before sunset. Warm, soft, directional light. Long shadows.</p>
              </div>
              <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 p-4 rounded border border-blue-500/30">
                <h3 className="font-bold text-blue-300">Blue Hour</h3>
                <p className="text-sm text-gray-300">30 mins before sunrise / after sunset. Cool, even light. Deep blue sky. Great for cityscapes.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-green-400">Essential Gear</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li><strong>Sturdy Tripod:</strong> Non-negotiable for long exposures and low-light work.</li>
              <li><strong>Wide Angle Lens:</strong> 16-35mm for expansive scenes.</li>
              <li><strong>Polarizing Filter:</strong> Cuts reflections, deepens blue skies, saturates colors.</li>
              <li><strong>ND Filters:</strong> 6-10 stop for silky water/cloud motion during the day.</li>
              <li><strong>Graduated ND:</strong> Balances bright sky with darker foreground.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-green-400">Composition</h2>
            <div className="bg-slate-700 p-5 rounded space-y-3">
              <p><strong className="text-green-300">Foreground Interest:</strong> Rocks, flowers, leading lines draw the eye into the scene.</p>
              <p><strong className="text-green-300">Rule of Thirds:</strong> Place horizon on top or bottom third, not center (unless reflecting).</p>
              <p><strong className="text-green-300">Leading Lines:</strong> Roads, rivers, fences guide the viewer through the frame.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
