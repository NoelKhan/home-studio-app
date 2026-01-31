import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing Strategy | Home Studio Guide',
  description: 'Our pricing philosophy and packages.',
};

export default function PricingStrategyPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Investment Guide</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <p className="text-xl text-gray-300">
            Transparent pricing with no hidden fees. We believe in value-based pricing that rewards quality over quantity.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
             {/* Package 1 */}
             <div className="bg-slate-700 p-6 rounded-lg border border-slate-600 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2">Essential</h3>
                <div className="text-3xl font-bold text-green-400 mb-4">$299</div>
                <ul className="text-sm text-gray-300 space-y-3 mb-6 flex-grow">
                   <li>✓ 30 minute session</li>
                   <li>✓ 1 Look</li>
                   <li>✓ 3 Retouched Images</li>
                   <li>✓ Online Gallery</li>
                </ul>
                <button className="w-full bg-slate-600 hover:bg-slate-500 py-2 rounded text-white font-semibold transition">Select</button>
             </div>

             {/* Package 2 */}
             <div className="bg-slate-700 p-6 rounded-lg border-2 border-blue-500 transform -translate-y-2 flex flex-col shadow-xl shadow-blue-900/20">
                <div className="absolute top-0 right-0 bg-blue-500 text-xs px-2 py-1 rounded-bl font-bold">POPULAR</div>
                <h3 className="text-xl font-bold text-white mb-2">Signature</h3>
                <div className="text-3xl font-bold text-green-400 mb-4">$599</div>
                <ul className="text-sm text-gray-300 space-y-3 mb-6 flex-grow">
                   <li>✓ 90 minute session</li>
                   <li>✓ 3 Looks</li>
                   <li>✓ 10 Retouched Images</li>
                   <li>✓ $50 Print Credit</li>
                </ul>
                <button className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded text-white font-semibold transition">Select</button>
             </div>

             {/* Package 3 */}
             <div className="bg-slate-700 p-6 rounded-lg border border-slate-600 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2">Branding</h3>
                <div className="text-3xl font-bold text-green-400 mb-4">$1,299</div>
                <ul className="text-sm text-gray-300 space-y-3 mb-6 flex-grow">
                   <li>✓ 4 hour session</li>
                   <li>✓ Unlimited Looks</li>
                   <li>✓ 30 Retouched Images</li>
                   <li>✓ Commercial License</li>
                   <li>✓ Social Media Cuts</li>
                </ul>
                <button className="w-full bg-slate-600 hover:bg-slate-500 py-2 rounded text-white font-semibold transition">Select</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
