import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Color Theory | Home Studio Guide',
  description: 'Understanding how colors interact to create mood.',
};

export default function ColorTheoryPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Color Theory</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
           <div className="grid md:grid-cols-2 gap-6">
              <section>
                 <h2 className="text-xl font-bold text-pink-500 mb-3">Complementary</h2>
                 <p className="text-gray-300 text-sm mb-4">Colors opposite each other on the wheel. High contrast, energetic.</p>
                 <div className="flex h-16 rounded overflow-hidden">
                    <div className="bg-orange-500 w-1/2 flex items-center justify-center">Orange</div>
                    <div className="bg-blue-600 w-1/2 flex items-center justify-center">Teal</div>
                 </div>
              </section>

               <section>
                 <h2 className="text-xl font-bold text-emerald-500 mb-3">Analogous</h2>
                 <p className="text-gray-300 text-sm mb-4">Colors next to each other. Harmonious, calming, natural.</p>
                 <div className="flex h-16 rounded overflow-hidden">
                    <div className="bg-green-500 w-1/3"></div>
                    <div className="bg-emerald-600 w-1/3"></div>
                    <div className="bg-teal-700 w-1/3"></div>
                 </div>
              </section>
           </div>

           <div className="bg-slate-700 p-4 rounded">
              <h3 className="font-bold mb-2">Psychology</h3>
              <ul className="text-sm space-y-2 text-gray-400">
                 <li><span className="text-red-400 font-bold">Red:</span> Passion, anger, danger, speed.</li>
                 <li><span className="text-blue-400 font-bold">Blue:</span> Calm, professional, cold, sad.</li>
                 <li><span className="text-yellow-400 font-bold">Yellow:</span> Happy, caution, anxiety.</li>
                 <li><span className="text-purple-400 font-bold">Purple:</span> Royalty, mystery, spiritual.</li>
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
}
