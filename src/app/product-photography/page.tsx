import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Product Photography | Home Studio Guide',
  description: 'Lighting and styling products for e-commerce and catalogs.',
};

export default function ProductPhotographyPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Product Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400">E-Commerce Standards</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li><strong>White Background:</strong> Amazon requires pure white (#FFFFFF). Use a lightbox or sweep.</li>
              <li><strong>Product fills 85%</strong> of the frame.</li>
              <li><strong>Minimum 1000px</strong> on longest edge for zoom functionality.</li>
              <li><strong>No watermarks or text</strong> overlaid on the image.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400">Basic Two-Light Setup</h2>
            <div className="bg-slate-700 p-5 rounded">
              <ol className="list-decimal list-inside space-y-2 text-gray-300">
                <li>Place product on a sweep (curved white background).</li>
                <li><strong>Key Light:</strong> Softbox at 45° above and to the side. Creates shape.</li>
                <li><strong>Fill Light:</strong> Large reflector or second softbox opposite key. Reduces shadows.</li>
                <li><strong>Optional:</strong> Light behind the sweep pointing at it to blow out background to pure white.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400">Reflective Products (Glass, Metal)</h2>
            <div className="bg-amber-900/30 border border-amber-500/50 p-4 rounded">
              <p className="text-gray-300 text-sm">
                <strong>Problem:</strong> Reflective surfaces show everything—including you and your camera.
              </p>
              <p className="text-gray-300 text-sm mt-2">
                <strong>Solution:</strong> Use a &quot;light tent&quot; (white fabric cube) or photograph reflections of large white cards/softboxes. The product reflects the light source, not the environment.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
