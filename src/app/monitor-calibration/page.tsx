import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Monitor Calibration | Home Studio Guide',
  description: 'Ensuring accurate colors from screen to print.',
};

export default function MonitorCalibrationPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Monitor Calibration</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Why Calibrate?</h2>
            <p className="text-gray-300">
              If your monitor displays colors inaccurately, your edits will be wrong. You&apos;ll wonder why prints look different from your screen. Calibration ensures <strong>What You See Is What You Get (WYSIWYG)</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Calibration Tools</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-yellow-300 mb-2">Hardware Calibrators</h3>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li><strong>Datacolor SpyderX</strong> — ~$170, good for most photographers</li>
                  <li><strong>X-Rite i1Display Pro</strong> — ~$270, professional grade</li>
                  <li><strong>Calibrite ColorChecker</strong> — Successor to X-Rite</li>
                </ul>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-yellow-300 mb-2">How It Works</h3>
                <p className="text-sm text-gray-400">
                  The device hangs on your monitor. Software displays colors. The sensor reads them. A profile is created to correct your monitor&apos;s output.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Target Settings</h2>
            <div className="bg-slate-700 p-5 rounded">
              <ul className="space-y-2 text-gray-300">
                <li><strong>White Point:</strong> 6500K (D65) — Standard daylight</li>
                <li><strong>Gamma:</strong> 2.2 — Standard for Windows & web</li>
                <li><strong>Luminance:</strong> 80-120 cd/m² — Not too bright, especially for print work</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">How Often?</h2>
            <p className="text-gray-300">
              Recalibrate every <strong>2-4 weeks</strong>. Monitor color drifts over time, especially as backlights age.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
