import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Print Sizes & Resolution | Home Studio Guide',
  description: 'Understanding DPI, megapixels, and optimal print dimensions.',
};

export default function PrintSizesPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Print Sizes & Resolution</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400">The 300 DPI Standard</h2>
            <p className="text-gray-300">
              For high-quality prints, you need <strong>300 pixels per inch (DPI/PPI)</strong>. This means for an 8x10&quot; print, you need at least 2400 x 3000 pixels (7.2 megapixels).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400">Print Size Calculator</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-600">
                    <th className="text-left py-2 px-3 text-emerald-300">Print Size</th>
                    <th className="text-left py-2 px-3 text-emerald-300">Min Resolution (300 DPI)</th>
                    <th className="text-left py-2 px-3 text-emerald-300">Megapixels Needed</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  <tr className="border-b border-slate-700"><td className="py-2 px-3">4x6&quot;</td><td className="py-2 px-3">1200 x 1800</td><td className="py-2 px-3">2.2 MP</td></tr>
                  <tr className="border-b border-slate-700"><td className="py-2 px-3">5x7&quot;</td><td className="py-2 px-3">1500 x 2100</td><td className="py-2 px-3">3.2 MP</td></tr>
                  <tr className="border-b border-slate-700"><td className="py-2 px-3">8x10&quot;</td><td className="py-2 px-3">2400 x 3000</td><td className="py-2 px-3">7.2 MP</td></tr>
                  <tr className="border-b border-slate-700"><td className="py-2 px-3">11x14&quot;</td><td className="py-2 px-3">3300 x 4200</td><td className="py-2 px-3">13.9 MP</td></tr>
                  <tr className="border-b border-slate-700"><td className="py-2 px-3">16x20&quot;</td><td className="py-2 px-3">4800 x 6000</td><td className="py-2 px-3">28.8 MP</td></tr>
                  <tr><td className="py-2 px-3">24x36&quot;</td><td className="py-2 px-3">7200 x 10800</td><td className="py-2 px-3">77.8 MP</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400">Viewing Distance Matters</h2>
            <div className="bg-slate-700 p-4 rounded">
              <p className="text-gray-300 text-sm">
                The 300 DPI rule assumes the print is viewed up close. For large prints (billboards, gallery walls), viewers stand further back, so you can print at <strong>150-200 DPI</strong> without visible quality loss.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400">Common Aspect Ratios</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-700 p-3 rounded text-center">
                <span className="font-bold block">3:2</span>
                <span className="text-xs text-gray-400">Full frame default</span>
              </div>
              <div className="bg-slate-700 p-3 rounded text-center">
                <span className="font-bold block">4:3</span>
                <span className="text-xs text-gray-400">Micro 4/3, phones</span>
              </div>
              <div className="bg-slate-700 p-3 rounded text-center">
                <span className="font-bold block">1:1</span>
                <span className="text-xs text-gray-400">Square (Instagram)</span>
              </div>
              <div className="bg-slate-700 p-3 rounded text-center">
                <span className="font-bold block">16:9</span>
                <span className="text-xs text-gray-400">Panoramic, video</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
