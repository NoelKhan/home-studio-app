import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Copyright Law for Photographers | Home Studio Guide',
  description: 'Understanding your rights and protecting your work.',
};

export default function CopyrightLawPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Copyright Law for Photographers</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section className="bg-yellow-900/30 border border-yellow-500/50 p-4 rounded">
            <p className="text-gray-300 text-sm">
              <strong>Disclaimer:</strong> This is educational information, not legal advice. Laws vary by country.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">The Basics (US Law)</h2>
            <div className="space-y-3 text-gray-300">
              <p><strong>You own the copyright the moment you click the shutter.</strong> No registration required for ownership (but registration is required to sue for infringement).</p>
              <p>The photographer owns the image, not the subject—unless you sign those rights away in a contract.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">Work for Hire</h2>
            <div className="bg-slate-700 p-4 rounded">
              <p className="text-gray-300 text-sm">
                If you&apos;re an <strong>employee</strong> taking photos as part of your job, the employer owns the copyright. If you&apos;re an <strong>independent contractor</strong>, you own it unless there&apos;s a written &quot;work for hire&quot; agreement transferring rights.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">What to Do If Someone Steals Your Image</h2>
            <ol className="list-decimal list-inside text-gray-300 space-y-2">
              <li><strong>Document it:</strong> Screenshot the infringement with date/URL.</li>
              <li><strong>Send a DMCA Takedown:</strong> Notify the hosting platform (Instagram, website host).</li>
              <li><strong>Invoice them:</strong> Send a licensing fee request for unauthorized use.</li>
              <li><strong>Consult a lawyer:</strong> For significant infringement or commercial misuse.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">Register Your Work</h2>
            <p className="text-gray-300">
              In the US, register with the <strong>US Copyright Office</strong> within 3 months of publication (or before infringement). This allows you to sue for statutory damages ($750-$150,000 per work) and attorney&apos;s fees.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
