import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tethered Shooting | Home Studio Guide',
  description: 'Connecting your camera directly to a computer for instant review.',
};

export default function TetheringPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Tethered Shooting</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-orange-500">Why Tether?</h2>
            <p className="text-gray-300 mb-4">
              Looking at a 3-inch LCD screen leads to mistakes. Tethering shoots photos directly to your laptop&apos;s 15-inch screen so you can check focus, lighting, and styling in real-time.
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-700 p-4 rounded border border-slate-600">
                  <h3 className="font-bold text-orange-300 mb-2">Hardware Needed</h3>
                  <ul className="list-disc list-inside text-sm text-gray-400">
                      <li><strong>Tether Cable:</strong> High-quality USB-C to USB-C (TetherTools is standard).</li>
                      <li><strong>Cable Jerk Stopper:</strong> Prevents the cable from ripping out the port.</li>
                      <li><strong>Laptop Stand:</strong> A table or tripod-mounted tray.</li>
                  </ul>
              </div>
               <div className="bg-slate-700 p-4 rounded border border-slate-600">
                  <h3 className="font-bold text-orange-300 mb-2">Software Options</h3>
                  <ul className="list-disc list-inside text-sm text-gray-400">
                      <li><strong>Capture One Pro:</strong> The industry standard. Fastest transfer speeds.</li>
                      <li><strong>Lightroom Classic:</strong> Slower, but included in the Adobe plan.</li>
                      <li><strong>Smart Shooter 4:</strong> Good for specialized workflows.</li>
                  </ul>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
