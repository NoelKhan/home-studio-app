import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Flat Lay Photography | Home Studio Guide',
  description: 'Mastering the overhead aesthetic for social media and branding.',
};

export default function FlatLayPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Flat Lay Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-pink-400">The Instagram Aesthetic</h2>
            <p className="text-gray-300">
              Flat lay is shooting objects from directly above. Popular for food, fashion accessories, tech gadgets, and &quot;outfit of the day&quot; posts.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-pink-400">Composition Tips</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-pink-300 mb-2">Rule of Odds</h3>
                <p className="text-sm text-gray-400">Use 3 or 5 objects. Odd numbers are more visually interesting than even.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-pink-300 mb-2">Negative Space</h3>
                <p className="text-sm text-gray-400">Don&apos;t fill every inch. Leave room to breathe. Good for adding text overlays.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-pink-300 mb-2">Color Story</h3>
                <p className="text-sm text-gray-400">Stick to 2-3 colors max. Create harmony between objects, background, and props.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-pink-300 mb-2">Layering</h3>
                <p className="text-sm text-gray-400">Overlap objects slightly. Use varying heights (books, trays) to add dimension.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-pink-400">Camera Setup</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li><strong>Tripod with horizontal arm</strong> or boom stand to position camera directly above.</li>
              <li><strong>50mm lens</strong> on full frame (or 35mm on crop) minimizes distortion.</li>
              <li><strong>f/5.6 - f/8</strong> for sharpness across the flat plane.</li>
              <li><strong>Natural window light</strong> from the side creates soft shadows.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
