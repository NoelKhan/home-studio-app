import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DIY Product Table | Home Studio Guide',
  description: 'Building a shooting table for seamless white backgrounds.',
};

export default function ProductTablePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">DIY Product Table</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-purple-400">The &quot;Infinite&quot; White Background</h2>
            <p className="text-gray-300 mb-4">
              For e-commerce, you want a seamless curve (sweep) so there is no horizon line behind the product.
            </p>
          </section>

          <div className="space-y-4">
              <div className="bg-slate-700 p-4 rounded border-l-4 border-purple-500">
                  <h3 className="font-bold text-white">The Build</h3>
                  <p className="text-sm text-gray-300 mt-2">
                     1. Get a sturdy table.<br/>
                     2. Clamp a large sheet of <strong>translucent white acrylic (Plexiglass)</strong> to the front edge.<br/>
                     3. Bend it upwards and clamp it to a stand or wall behind the table.<br/>
                     4. This creates a gentle curve.
                  </p>
              </div>

               <div className="bg-slate-700 p-4 rounded border-l-4 border-purple-500">
                  <h3 className="font-bold text-white">Lighting Advantage</h3>
                  <p className="text-sm text-gray-300 mt-2">
                     Because the acrylic is translucent, you can place a strobe <strong>UNDER</strong> the table pointing up. This blows out the white background to pure 255 white, making cutting out the product in Photoshop effortless.
                  </p>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
