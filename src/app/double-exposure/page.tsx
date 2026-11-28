import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Double Exposure | Home Studio Guide',
  description: 'Creating multiple exposure images in-camera and in post-processing.',
};

export default function DoubleExposurePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Double Exposure</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-purple-500">Layering Realities</h2>
            <p className="text-gray-300">
              Combining two images to create a surreal or narrative effect.
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-700 p-4 rounded">
              <h3 className="font-bold text-purple-300 mb-2">Technique 1: Silhouette Fill</h3>
              <p className="text-sm text-gray-400">
                Shoot a high-contrast silhouette against a bright white background. Then, shoot a texture (forest, city) to fill the black shape.
              </p>
            </div>
            <div className="bg-slate-700 p-4 rounded">
              <h3 className="font-bold text-purple-300 mb-2">Technique 2: Ghosting</h3>
              <p className="text-sm text-gray-400">
                Shoot a portrait, move slightly, and shoot again with underexposure to create a motion blur or &quot;spirit&quot; effect.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
