import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Newborn Photography | Home Studio Guide',
  description: 'Safely photographing newborns in the first 14 days.',
};

export default function NewbornPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Newborn Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section className="bg-red-900/30 border border-red-500/50 p-4 rounded">
            <h2 className="text-xl font-bold text-red-300 mb-2">⚠️ Safety First</h2>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>• NEVER leave a baby unattended on a prop, even for a second.</li>
              <li>• Always have a spotter (parent) within arm&apos;s reach.</li>
              <li>• Support the head at all times.</li>
              <li>• Keep the room warm (80-85°F / 27-29°C).</li>
              <li>• Some &quot;posed&quot; shots are composites—never force a position.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-pink-400">The Ideal Window: Days 5-14</h2>
            <p className="text-gray-300">
              Newborns are sleepiest and most flexible in the first two weeks. They curl naturally into fetal positions. After 14 days, they&apos;re more alert and less pliable.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-pink-400">Essentials</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold mb-2">Lighting</h3>
                <p className="text-sm text-gray-400">Natural window light (soft, diffused) is preferred. Use a reflector to fill shadows. No flash near baby&apos;s eyes.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold mb-2">Props</h3>
                <p className="text-sm text-gray-400">Wraps, blankets, headbands, baskets. Keep textures neutral (cream, beige, soft pastels).</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold mb-2">White Noise</h3>
                <p className="text-sm text-gray-400">A loud &quot;shushing&quot; machine keeps babies asleep through the session.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold mb-2">Patience</h3>
                <p className="text-sm text-gray-400">Sessions last 2-4 hours. Babies need feeding, changing, soothing. Don&apos;t rush.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
