import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Real Estate Photography | Home Studio Guide',
  description: 'Shooting interiors and exteriors for property listings.',
};

export default function RealEstatePhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Real Estate Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">The Goal</h2>
            <p className="text-gray-300">
              Make spaces look inviting, spacious, and true to life. Buyers want to see themselves living there.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">Essential Gear</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li><strong>Ultra-Wide Lens:</strong> 10-18mm on crop, 16-35mm on full frame. Shows more room in tight spaces.</li>
              <li><strong>Tripod:</strong> Low-light interiors require stability for HDR bracketing.</li>
              <li><strong>Remote Trigger:</strong> Avoid camera shake during long exposures.</li>
              <li><strong>Flash (Optional):</strong> For &quot;flambient&quot; technique—blending flash with ambient light.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">Shooting Technique</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-blue-300 mb-2">Camera Height</h3>
                <p className="text-sm text-gray-400">Shoot from chest height (~4-5 feet). Too low makes ceilings dominant. Too high feels like surveillance.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-blue-300 mb-2">Keep Verticals Straight</h3>
                <p className="text-sm text-gray-400">Walls and door frames must be perfectly vertical. Level your tripod. Fix in post with lens correction.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-blue-300 mb-2">Bracket for HDR</h3>
                <p className="text-sm text-gray-400">Take 3-5 exposures (dark to bright) to capture both window light and interior shadows. Merge in Lightroom.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-blue-300 mb-2">Stage the Scene</h3>
                <p className="text-sm text-gray-400">Clear clutter, make beds, turn on all lights, add fresh flowers or a bowl of fruit. Details matter.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
