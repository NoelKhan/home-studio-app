import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cyanotype Process | Home Studio Guide',
  description: 'Blueprint photography: chemicals, sun printing, and toning.',
};

export default function CyanotypePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Cyanotypes (Blueprints)</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-blue-500">Sun Printing</h2>
            <p className="text-gray-300">
              One of the oldest photographic processes. Using ferric ammonium citrate and potassium ferricyanide to create Prussian Blue prints using only UV light (the sun).
            </p>
          </section>

          <div className="bg-slate-700 text-slate-200 p-6 rounded-lg text-center font-serif italic border border-blue-900 shadow-[0_0_15px_rgba(37,99,235,0.3)]">
             &quot;Shadows of objects placed upon the paper leave their white imprint on a deep blue sky.&quot;
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-[#003153] p-4 text-white text-center rounded">Original Blue</div>
             <div className="bg-[#4b3621] p-4 text-white text-center rounded">Tea Toned (Brown)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
