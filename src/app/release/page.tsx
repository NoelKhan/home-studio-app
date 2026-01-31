'use client';

import { useState, useRef } from 'react';
import Navigation from '@/components/Navigation';

export default function ReleasePage() {
  const [formData, setFormData] = useState({
    modelName: '',
    modelAddress: '',
    photographerName: '',
    photographerBusiness: '',
    shootDate: new Date().toISOString().split('T')[0],
    shootLocation: '',
    description: '',
    compensation: 'tfp',
    compensationDetails: '',
  });
  const [showPreview, setShowPreview] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">📄 Model Release Form</h1>
        <p className="text-gray-400 mb-8">Generate a simple model release for your shoots</p>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Form */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">Fill in Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Model&apos;s Full Name *</label>
                <input
                  type="text"
                  value={formData.modelName}
                  onChange={(e) => setFormData({...formData, modelName: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Model&apos;s Address</label>
                <input
                  type="text"
                  value={formData.modelAddress}
                  onChange={(e) => setFormData({...formData, modelAddress: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  placeholder="123 Main St, City, State"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Photographer&apos;s Name *</label>
                <input
                  type="text"
                  value={formData.photographerName}
                  onChange={(e) => setFormData({...formData, photographerName: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Business Name (optional)</label>
                <input
                  type="text"
                  value={formData.photographerBusiness}
                  onChange={(e) => setFormData({...formData, photographerBusiness: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  placeholder="Your Photography LLC"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Shoot Date *</label>
                  <input
                    type="date"
                    value={formData.shootDate}
                    onChange={(e) => setFormData({...formData, shootDate: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.shootLocation}
                    onChange={(e) => setFormData({...formData, shootLocation: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    placeholder="Studio/Address"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Shoot Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  rows={2}
                  placeholder="Portrait session, headshots, etc."
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Compensation</label>
                <select
                  value={formData.compensation}
                  onChange={(e) => setFormData({...formData, compensation: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                >
                  <option value="tfp">TFP (Time for Prints)</option>
                  <option value="paid">Paid Session</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {formData.compensation !== 'tfp' && (
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Compensation Details</label>
                  <input
                    type="text"
                    value={formData.compensationDetails}
                    onChange={(e) => setFormData({...formData, compensationDetails: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    placeholder="$XXX or describe arrangement"
                  />
                </div>
              )}

              <button
                onClick={() => setShowPreview(true)}
                disabled={!formData.modelName || !formData.photographerName}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-4 py-3 rounded-lg font-medium transition-colors"
              >
                Preview Release Form
              </button>
            </div>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">⚠️ Important Notes</h2>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• This is a <span className="text-yellow-400">basic template</span> for personal/portfolio use</li>
                <li>• For commercial work, consult a lawyer for proper contracts</li>
                <li>• Both parties should keep a signed copy</li>
                <li>• For minors, a parent/guardian must sign</li>
                <li>• Consider adding a witness signature for important shoots</li>
              </ul>
            </div>

            <div className="bg-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">📋 When You Need a Release</h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span className="text-gray-300">Publishing photos on social media</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span className="text-gray-300">Using in portfolio or website</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span className="text-gray-300">Selling prints or stock photos</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span className="text-gray-300">Any commercial use</span>
                </div>
                <div className="flex items-start gap-2 mt-4">
                  <span className="text-gray-500">○</span>
                  <span className="text-gray-500">Personal photos for yourself only - no release needed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white text-black rounded-lg max-w-2xl w-full my-8">
              <div className="p-4 border-b flex justify-between items-center">
                <h3 className="font-semibold">Model Release Preview</h3>
                <div className="flex gap-2">
                  <button
                    onClick={handlePrint}
                    className="bg-blue-600 text-white px-4 py-1 rounded text-sm hover:bg-blue-700"
                  >
                    🖨️ Print
                  </button>
                  <button
                    onClick={() => setShowPreview(false)}
                    className="text-gray-500 hover:text-black text-xl"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              <div ref={printRef} className="p-8 print:p-4" id="release-form">
                <h1 className="text-2xl font-bold text-center mb-6">MODEL RELEASE FORM</h1>
                
                <p className="mb-4 text-sm leading-relaxed">
                  I, <strong className="underline">{formData.modelName || '________________'}</strong> 
                  {formData.modelAddress && `, residing at ${formData.modelAddress}`}, 
                  hereby grant <strong className="underline">{formData.photographerName || '________________'}</strong>
                  {formData.photographerBusiness && ` (${formData.photographerBusiness})`} 
                  {' '}(&quot;Photographer&quot;) the irrevocable right to use my image, likeness, and any photographs 
                  taken of me on <strong className="underline">{formData.shootDate}</strong>
                  {formData.shootLocation && ` at ${formData.shootLocation}`}
                  {formData.description && ` (${formData.description})`}.
                </p>

                <p className="mb-4 text-sm leading-relaxed">
                  I grant permission for my image to be used for the following purposes:
                </p>

                <ul className="mb-4 text-sm list-disc list-inside space-y-1">
                  <li>Portfolio and promotional materials</li>
                  <li>Social media platforms</li>
                  <li>Website and online galleries</li>
                  <li>Print and digital publications</li>
                  <li>Stock photography and licensing</li>
                </ul>

                <p className="mb-4 text-sm leading-relaxed">
                  I understand that my image may be edited, cropped, or altered. I waive any right to 
                  inspect or approve the finished photographs or the use to which they may be applied.
                </p>

                <p className="mb-4 text-sm leading-relaxed">
                  <strong>Compensation:</strong>{' '}
                  {formData.compensation === 'tfp' 
                    ? 'This is a TFP (Time for Prints) arrangement. Model will receive digital copies of select edited images.'
                    : formData.compensationDetails || 'As agreed upon separately.'}
                </p>

                <p className="mb-6 text-sm leading-relaxed">
                  I am of legal age and have read this release before signing. I fully understand its contents.
                </p>

                <div className="grid grid-cols-2 gap-8 mt-8">
                  <div>
                    <p className="font-semibold mb-4">MODEL:</p>
                    <p className="border-b border-black mb-1 h-8"></p>
                    <p className="text-xs text-gray-600">Signature</p>
                    <p className="mt-4 border-b border-black mb-1 h-6"></p>
                    <p className="text-xs text-gray-600">Print Name: {formData.modelName}</p>
                    <p className="mt-4 border-b border-black mb-1 h-6"></p>
                    <p className="text-xs text-gray-600">Date</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-4">PHOTOGRAPHER:</p>
                    <p className="border-b border-black mb-1 h-8"></p>
                    <p className="text-xs text-gray-600">Signature</p>
                    <p className="mt-4 border-b border-black mb-1 h-6"></p>
                    <p className="text-xs text-gray-600">Print Name: {formData.photographerName}</p>
                    <p className="mt-4 border-b border-black mb-1 h-6"></p>
                    <p className="text-xs text-gray-600">Date</p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t">
                  <p className="font-semibold mb-4">WITNESS (Optional):</p>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="border-b border-black mb-1 h-8"></p>
                      <p className="text-xs text-gray-600">Signature</p>
                    </div>
                    <div>
                      <p className="border-b border-black mb-1 h-8"></p>
                      <p className="text-xs text-gray-600">Print Name</p>
                    </div>
                    <div>
                      <p className="border-b border-black mb-1 h-8"></p>
                      <p className="text-xs text-gray-600">Date</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Print Styles */}
        <style jsx global>{`
          @media print {
            body * {
              visibility: hidden;
            }
            #release-form, #release-form * {
              visibility: visible;
            }
            #release-form {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
            }
          }
        `}</style>
      </div>
    </main>
  );
}
