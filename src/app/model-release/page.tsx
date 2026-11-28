import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Model Release Forms | Home Studio Guide',
  description: 'Legal essentials for photographing people.',
};

export default function ModelReleasePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Model Release Forms</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section className="bg-red-900/30 border border-red-500/50 p-4 rounded">
            <h2 className="text-xl font-bold text-red-300 mb-2">⚠️ I Am Not a Lawyer</h2>
            <p className="text-gray-300 text-sm">
              This is general guidance, not legal advice. Consult an attorney for your specific situation and jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-violet-400">When Do You Need One?</h2>
            <div className="space-y-3">
              <div className="bg-green-900/30 border border-green-500/50 p-4 rounded">
                <h3 className="font-bold text-green-300">✓ Generally NOT Required</h3>
                <ul className="text-sm text-gray-400 mt-2 space-y-1">
                  <li>• Editorial use (news, documentary, art)</li>
                  <li>• Personal portfolio display</li>
                  <li>• Photos in public spaces where there&apos;s no expectation of privacy</li>
                </ul>
              </div>
              <div className="bg-red-900/30 border border-red-500/50 p-4 rounded">
                <h3 className="font-bold text-red-300">✗ Required</h3>
                <ul className="text-sm text-gray-400 mt-2 space-y-1">
                  <li>• Commercial use (advertising, selling products)</li>
                  <li>• Stock photography sales</li>
                  <li>• Endorsement or testimonial use</li>
                  <li>• When subject is identifiable and image is used for profit</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-violet-400">What Should It Include?</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Full legal name of model</li>
              <li>Description of the shoot or images</li>
              <li>Grant of rights (what you can do with the images)</li>
              <li>Compensation (even if it&apos;s &quot;TFP&quot; - Time For Prints)</li>
              <li>Signatures of both parties (and guardian if minor)</li>
              <li>Date and location</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
