import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Architecture Photography | Home Studio Guide',
  description: 'Techniques for real estate and architectural photography.',
};

export default function ArchitecturePhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Architecture Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-400">Lines & Perspectives</h2>
            <p className="text-gray-300">
              Using tilt-shift lenses to keep verticals straight. HDR vs Flambient (Flash + Ambient) blending for interiors.
            </p>
          </section>

          <div className="p-4 border border-slate-600 rounded">
            <h3 className="font-bold mb-2">The &quot;Flambient&quot; Recipe</h3>
            <ol className="list-decimal list-inside text-sm text-gray-300 space-y-2">
                <li>Shot 1: Ambient exposure (for window views)</li>
                <li>Shot 2: Flash exposure (for color accuracy)</li>
                <li>Shot 3: Window pull (dark exposure for highlights)</li>
                <li>Blend in Photoshop &quot;Lighten&quot; mode</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
