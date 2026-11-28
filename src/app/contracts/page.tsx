'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function ContractsPage() {
  const [contractType, setContractType] = useState('portrait');
  const [formData, setFormData] = useState({
    photographerName: '',
    photographerAddress: '',
    photographerPhone: '',
    photographerEmail: '',
    clientName: '',
    clientAddress: '',
    clientPhone: '',
    clientEmail: '',
    sessionDate: '',
    sessionTime: '',
    sessionLocation: '',
    sessionDuration: '2 hours',
    totalPrice: '',
    deposit: '',
    deliverables: '20-30 edited digital images',
    deliveryTime: '2 weeks',
    additionalTerms: ''
  });

  const contractTypes = [
    { id: 'portrait', name: 'Portrait Session', icon: '👤' },
    { id: 'event', name: 'Event Coverage', icon: '🎉' },
    { id: 'product', name: 'Product Photography', icon: '📦' },
    { id: 'tfp', name: 'TFP/Collaboration', icon: '🤝' },
    { id: 'commercial', name: 'Commercial License', icon: '💼' },
  ];

  const clauses = {
    portrait: [
      {
        title: 'Session Details',
        content: `The Photographer agrees to provide photography services on {sessionDate} at {sessionTime} at {sessionLocation} for approximately {sessionDuration}.`
      },
      {
        title: 'Payment Terms',
        content: `Total session fee: ${formData.totalPrice || '[AMOUNT]'}. A non-refundable deposit of ${formData.deposit || '[DEPOSIT]'} is due upon signing. Remaining balance is due on or before the session date.`
      },
      {
        title: 'Deliverables',
        content: `Client will receive ${formData.deliverables} within ${formData.deliveryTime} of the session date. Images will be delivered via online gallery with download access.`
      },
      {
        title: 'Copyright & Usage',
        content: `The Photographer retains full copyright of all images. Client receives a personal use license for the delivered images. Images may not be used for commercial purposes without written permission.`
      },
      {
        title: 'Model Release',
        content: `Client grants the Photographer permission to use images for portfolio, social media, marketing, and promotional purposes unless otherwise specified in writing.`
      },
      {
        title: 'Cancellation Policy',
        content: `Cancellation within 48 hours of the session forfeits the deposit. Rescheduling is available with at least 24 hours notice, subject to availability.`
      },
      {
        title: 'Limitation of Liability',
        content: `In the unlikely event of equipment failure or other circumstances beyond the Photographer's control, liability is limited to a full refund of payments made.`
      }
    ],
    event: [
      {
        title: 'Event Details',
        content: `The Photographer agrees to provide photography coverage for the event on {sessionDate} at {sessionLocation} for the duration of {sessionDuration}.`
      },
      {
        title: 'Payment Terms',
        content: `Total fee: ${formData.totalPrice || '[AMOUNT]'}. A 50% deposit of ${formData.deposit || '[DEPOSIT]'} is required to secure the date. Final payment is due one week before the event.`
      },
      {
        title: 'Coverage & Deliverables',
        content: `Photographer will provide continuous coverage during contracted hours. Client will receive ${formData.deliverables} within ${formData.deliveryTime}.`
      },
      {
        title: 'Cooperation',
        content: `Client agrees to provide a shot list of important moments/people. Photographer requires reasonable time for formal/group photos if requested.`
      },
      {
        title: 'Copyright & Usage',
        content: `The Photographer retains full copyright. Client receives personal use license. Commercial or publication use requires separate licensing.`
      },
      {
        title: 'Cancellation',
        content: `Cancellation within 30 days forfeits the deposit. Cancellation within 14 days requires full payment. Force majeure events will be handled case by case.`
      }
    ],
    product: [
      {
        title: 'Project Scope',
        content: `The Photographer agrees to photograph [NUMBER] products at {sessionLocation} on {sessionDate}. Estimated time: {sessionDuration}.`
      },
      {
        title: 'Payment Terms',
        content: `Total project fee: ${formData.totalPrice || '[AMOUNT]'}. 50% deposit required before shoot. Balance due upon delivery of final images.`
      },
      {
        title: 'Deliverables',
        content: `Client will receive ${formData.deliverables} per product, edited and optimized for intended use (web/print). Delivery within ${formData.deliveryTime}.`
      },
      {
        title: 'Product Handling',
        content: `Client is responsible for providing products in sellable condition. Photographer will handle products with care but is not liable for items damaged during normal handling.`
      },
      {
        title: 'Usage Rights',
        content: `Client receives unlimited commercial use license for the delivered images for their business. Photographer retains portfolio rights unless otherwise agreed.`
      },
      {
        title: 'Revisions',
        content: `Fee includes one round of reasonable revisions. Additional revision rounds or significant changes may incur extra charges.`
      }
    ],
    tfp: [
      {
        title: 'Collaboration Agreement',
        content: `This is a Time for Print (TFP) collaboration between Photographer and Model/Collaborator. No money is exchanged.`
      },
      {
        title: 'Session Details',
        content: `The collaborative shoot will take place on {sessionDate} at {sessionLocation} for approximately {sessionDuration}.`
      },
      {
        title: 'Mutual Deliverables',
        content: `Both parties agree to: [X] edited images delivered within ${formData.deliveryTime}. Both parties receive equal usage rights for portfolio and social media.`
      },
      {
        title: 'Usage Rights',
        content: `Both Photographer and Collaborator may use images for: portfolio, social media, personal promotion. Commercial use requires mutual written consent.`
      },
      {
        title: 'Credit',
        content: `Both parties agree to credit each other when posting images publicly. Tags and mentions on social media are encouraged.`
      },
      {
        title: 'Cancellation',
        content: `Either party may cancel with 24 hours notice. Repeated cancellations may result in future collaboration requests being declined.`
      }
    ],
    commercial: [
      {
        title: 'License Grant',
        content: `The Photographer grants the Client a [EXCLUSIVE/NON-EXCLUSIVE] license to use the specified images for commercial purposes as defined below.`
      },
      {
        title: 'Permitted Uses',
        content: `Licensed use includes: [List specific uses - advertising, packaging, web, social media, print, etc.]. Geographic scope: [Worldwide/Regional]. Duration: [Time period].`
      },
      {
        title: 'License Fee',
        content: `Total license fee: ${formData.totalPrice || '[AMOUNT]'}. Payment due within 30 days of signing.`
      },
      {
        title: 'Restrictions',
        content: `Images may not be: sublicensed, resold, used in defamatory context, or modified beyond reasonable color/cropping adjustments without written permission.`
      },
      {
        title: 'Copyright Notice',
        content: `Photographer retains copyright. Client has usage rights as specified. Credit: "[Photographer name]" required where reasonable.`
      },
      {
        title: 'Warranty',
        content: `Photographer warrants they own the copyright and have authority to license. Model releases for recognizable individuals are photographer's responsibility.`
      }
    ]
  };

  const currentClauses = clauses[contractType as keyof typeof clauses] || clauses.portrait;

  const generateContract = () => {
    let contract = `
═══════════════════════════════════════════════════════════════
                    PHOTOGRAPHY ${contractType.toUpperCase()} AGREEMENT
═══════════════════════════════════════════════════════════════

Date: ${new Date().toLocaleDateString()}

PHOTOGRAPHER:
${formData.photographerName || '[Photographer Name]'}
${formData.photographerAddress || '[Address]'}
${formData.photographerPhone || '[Phone]'}
${formData.photographerEmail || '[Email]'}

CLIENT:
${formData.clientName || '[Client Name]'}
${formData.clientAddress || '[Address]'}
${formData.clientPhone || '[Phone]'}
${formData.clientEmail || '[Email]'}

───────────────────────────────────────────────────────────────
                         TERMS AND CONDITIONS
───────────────────────────────────────────────────────────────

`;

    currentClauses.forEach((clause, idx) => {
      const content = clause.content
        .replace('{sessionDate}', formData.sessionDate || '[DATE]')
        .replace('{sessionTime}', formData.sessionTime || '[TIME]')
        .replace('{sessionLocation}', formData.sessionLocation || '[LOCATION]')
        .replace('{sessionDuration}', formData.sessionDuration);
      
      contract += `${idx + 1}. ${clause.title.toUpperCase()}\n${content}\n\n`;
    });

    if (formData.additionalTerms) {
      contract += `ADDITIONAL TERMS:\n${formData.additionalTerms}\n\n`;
    }

    contract += `
───────────────────────────────────────────────────────────────
                           SIGNATURES
───────────────────────────────────────────────────────────────

By signing below, both parties agree to the terms and conditions
outlined in this agreement.


Photographer: _________________________  Date: _______________

Print Name: ${formData.photographerName || '________________________'}


Client: _______________________________  Date: _______________

Print Name: ${formData.clientName || '________________________'}


═══════════════════════════════════════════════════════════════
`;

    return contract;
  };

  const copyContract = () => {
    navigator.clipboard.writeText(generateContract());
    alert('Contract copied to clipboard!');
  };

  const downloadContract = () => {
    const blob = new Blob([generateContract()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `photography-contract-${contractType}-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Contract Generator</h1>
        <p className="text-gray-400 mb-8">Create professional photography contracts</p>

        {/* Contract Type Selection */}
        <div className="flex flex-wrap gap-2 mb-8">
          {contractTypes.map(type => (
            <button
              key={type.id}
              onClick={() => setContractType(type.id)}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                contractType === type.id
                  ? 'bg-yellow-600'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <span>{type.icon}</span>
              {type.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <div className="space-y-6">
            {/* Photographer Info */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">📷 Photographer Details</h2>
              <div className="grid gap-3">
                <input
                  type="text"
                  placeholder="Your Name / Business Name"
                  value={formData.photographerName}
                  onChange={(e) => setFormData({...formData, photographerName: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                />
                <input
                  type="text"
                  placeholder="Address"
                  value={formData.photographerAddress}
                  onChange={(e) => setFormData({...formData, photographerAddress: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Phone"
                    value={formData.photographerPhone}
                    onChange={(e) => setFormData({...formData, photographerPhone: e.target.value})}
                    className="bg-gray-700 rounded p-2"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.photographerEmail}
                    onChange={(e) => setFormData({...formData, photographerEmail: e.target.value})}
                    className="bg-gray-700 rounded p-2"
                  />
                </div>
              </div>
            </div>

            {/* Client Info */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">👤 Client Details</h2>
              <div className="grid gap-3">
                <input
                  type="text"
                  placeholder="Client Name"
                  value={formData.clientName}
                  onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                />
                <input
                  type="text"
                  placeholder="Client Address"
                  value={formData.clientAddress}
                  onChange={(e) => setFormData({...formData, clientAddress: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Phone"
                    value={formData.clientPhone}
                    onChange={(e) => setFormData({...formData, clientPhone: e.target.value})}
                    className="bg-gray-700 rounded p-2"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.clientEmail}
                    onChange={(e) => setFormData({...formData, clientEmail: e.target.value})}
                    className="bg-gray-700 rounded p-2"
                  />
                </div>
              </div>
            </div>

            {/* Session Details */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">📅 Session Details</h2>
              <div className="grid gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={formData.sessionDate}
                    onChange={(e) => setFormData({...formData, sessionDate: e.target.value})}
                    className="bg-gray-700 rounded p-2"
                  />
                  <input
                    type="time"
                    value={formData.sessionTime}
                    onChange={(e) => setFormData({...formData, sessionTime: e.target.value})}
                    className="bg-gray-700 rounded p-2"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Location"
                  value={formData.sessionLocation}
                  onChange={(e) => setFormData({...formData, sessionLocation: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                />
                <select
                  value={formData.sessionDuration}
                  onChange={(e) => setFormData({...formData, sessionDuration: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                >
                  <option value="1 hour">1 hour</option>
                  <option value="2 hours">2 hours</option>
                  <option value="3 hours">3 hours</option>
                  <option value="4 hours">4 hours</option>
                  <option value="Half day (4-5 hours)">Half day (4-5 hours)</option>
                  <option value="Full day (8 hours)">Full day (8 hours)</option>
                </select>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">💰 Payment & Delivery</h2>
              <div className="grid gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Total Price (e.g., $300)"
                    value={formData.totalPrice}
                    onChange={(e) => setFormData({...formData, totalPrice: e.target.value})}
                    className="bg-gray-700 rounded p-2"
                  />
                  <input
                    type="text"
                    placeholder="Deposit (e.g., $100)"
                    value={formData.deposit}
                    onChange={(e) => setFormData({...formData, deposit: e.target.value})}
                    className="bg-gray-700 rounded p-2"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Deliverables (e.g., 20-30 edited images)"
                  value={formData.deliverables}
                  onChange={(e) => setFormData({...formData, deliverables: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                />
                <input
                  type="text"
                  placeholder="Delivery Time (e.g., 2 weeks)"
                  value={formData.deliveryTime}
                  onChange={(e) => setFormData({...formData, deliveryTime: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                />
              </div>
            </div>

            {/* Additional Terms */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">📝 Additional Terms</h2>
              <textarea
                placeholder="Any additional terms or notes..."
                value={formData.additionalTerms}
                onChange={(e) => setFormData({...formData, additionalTerms: e.target.value})}
                className="w-full bg-gray-700 rounded p-3 min-h-[100px]"
              />
            </div>
          </div>

          {/* Preview */}
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">📄 Contract Preview</h2>
              <div className="flex gap-2">
                <button
                  onClick={copyContract}
                  className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-sm"
                >
                  📋 Copy
                </button>
                <button
                  onClick={downloadContract}
                  className="bg-yellow-600 hover:bg-yellow-500 px-3 py-1 rounded text-sm"
                >
                  💾 Download
                </button>
              </div>
            </div>
            
            <div className="bg-gray-900 rounded-lg p-4 font-mono text-xs whitespace-pre-wrap max-h-[600px] overflow-y-auto">
              {generateContract()}
            </div>
            
            <div className="mt-4 p-3 bg-yellow-900/30 rounded-lg text-sm">
              <p className="text-yellow-400 font-semibold">⚠️ Disclaimer</p>
              <p className="text-gray-300 mt-1">
                This is a template for reference only. Consult a legal professional for contracts used in actual business transactions.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
