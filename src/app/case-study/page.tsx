import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Case Studies | Home Studio Guide',
  description: 'Deep dives into specific photo sessions.',
};

export default function CaseStudyPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Case Studies</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <p className="text-xl text-gray-300">
            Real sessions, real challenges, real results. See how we handle diverse client needs in our home studio.
          </p>
          
          <div className="space-y-6">
             {/* Case Study 1 */}
             <div className="bg-slate-700 rounded overflow-hidden">
                <div className="h-48 bg-gray-600 flex items-center justify-center">
                    <span className="text-gray-400">Cover Image: Corporate Branding</span>
                </div>
                <div className="p-6">
                    <h2 className="text-2xl font-bold mb-2">The &quot;Tech CEO&quot; Branding Session</h2>
                    <p className="text-gray-300 mb-4">
                        <strong>Challenge:</strong> Client needed high-end, authoritative portraits but only had 30 minutes.
                        <br />
                        <strong>Solution:</strong> Pre-lit 3-point lighting setup with a grey seamless backdrop for quick outfit changes.
                    </p>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition">Read Full Story</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
