import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Scanography | Home Studio Guide',
  description: 'Using a flatbed scanner as a high-resolution camera.',
};

export default function ScanographyPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Scanography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-500">The Flatbed Studio</h2>
            <p className="text-gray-300">
              Your scanner isn&apos;t just for documents. It&apos;s a high-megapixel macro camera with a very shallow depth of field and unique lighting characteristic.
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
             <div className="bg-slate-700 p-4 rounded border-l-4 border-cyan-500">
                <h3 className="font-bold text-lg mb-2">Technique</h3>
                <p className="text-gray-300 text-sm">
                   Arrange flowers, objects, or even old photos on the glass. Leave the lid OPEN for a black background (if scanning in a dark room), or cover with a backdrop.
                </p>
             </div>
             <div className="bg-slate-700 p-4 rounded border-l-4 border-cyan-500">
                <h3 className="font-bold text-lg mb-2">Advantages</h3>
                <ul className="list-disc list-inside text-gray-300 text-sm">
                   <li>Extreme detail (often 600dpi+)</li>
                   <li>Unique &quot;falling off&quot; focus</li>
                   <li>Bottom-up lighting</li>
                   <li>Total control in a small space</li>
                </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
