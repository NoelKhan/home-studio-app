'use client';

import React from 'react';

export default function PhotoBusinessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-white mb-4 text-center">
          📸 Photography Business Guide
        </h1>
        <p className="text-xl text-gray-300 text-center mb-12">
          Turn your passion into profit - Build a sustainable photography business
        </p>

        {/* Business Models */}
        <section className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">💼 Business Models</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                model: "Portrait Photography",
                income: "$2,000-10,000/month",
                types: ["Family portraits", "Headshots", "Senior photos", "Engagement"],
                pricing: "$300-2,000 per session",
                pros: "High margins, repeat clients, word-of-mouth growth",
                cons: "Seasonal, requires client interaction"
              },
              {
                model: "Wedding Photography",
                income: "$5,000-15,000/month",
                types: ["Full-day coverage", "Engagement shoots", "Bridal sessions", "Albums"],
                pricing: "$2,000-10,000 per wedding",
                pros: "High-value contracts, portfolio showcase, referrals",
                cons: "Long hours, seasonal, high pressure"
              },
              {
                model: "Commercial Photography",
                income: "$3,000-20,000/month",
                types: ["Product photos", "Real estate", "Food", "Corporate"],
                pricing: "$500-5,000 per project",
                pros: "Business clients, recurring work, higher budgets",
                cons: "Competitive, requires commercial portfolio"
              },
              {
                model: "Event Photography",
                income: "$2,000-8,000/month",
                types: ["Corporate events", "Parties", "Conferences", "Sports"],
                pricing: "$500-3,000 per event",
                pros: "Consistent demand, networking opportunities",
                cons: "Irregular schedule, fast-paced work"
              },
              {
                model: "Stock Photography",
                income: "$500-5,000/month",
                types: ["Shutterstock", "Adobe Stock", "Getty Images", "iStock"],
                pricing: "$0.25-$100 per download",
                pros: "Passive income, scalable, work once earn forever",
                cons: "Competitive, takes time to build portfolio"
              },
              {
                model: "Online Courses/Workshops",
                income: "$1,000-10,000/month",
                types: ["Udemy courses", "Skillshare", "1-on-1 coaching", "Group workshops"],
                pricing: "$50-500 per student",
                pros: "Leverage expertise, passive income potential",
                cons: "Requires teaching skills, time to create content"
              }
            ].map((model, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-blue-300 mb-3">{model.model}</h3>
                <div className="text-green-400 font-bold text-lg mb-4">{model.income}</div>
                
                <div className="mb-4">
                  <div className="text-sm text-gray-400 mb-2">Types:</div>
                  {model.types.map((type, idx) => (
                    <div key={idx} className="text-white text-sm">• {type}</div>
                  ))}
                </div>
                
                <div className="mb-4">
                  <div className="text-sm text-gray-400">Pricing:</div>
                  <div className="text-white font-semibold">{model.pricing}</div>
                </div>
                
                <div className="mb-3">
                  <div className="text-sm text-green-400 mb-1">✅ Pros:</div>
                  <div className="text-white text-sm">{model.pros}</div>
                </div>
                
                <div>
                  <div className="text-sm text-red-400 mb-1">⚠️ Cons:</div>
                  <div className="text-white text-sm">{model.cons}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Strategy */}
        <section className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">💰 Pricing Strategy</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-300 mb-4">Pricing Formula</h3>
              <div className="bg-black/30 rounded-xl p-6 mb-6">
                <div className="text-white mb-4 font-mono">
                  <div className="text-yellow-400 text-lg mb-2">Base Price Calculation:</div>
                  <div>Cost of Business (COB)</div>
                  <div>+ Desired Profit</div>
                  <div>+ Perceived Value</div>
                  <div className="border-t border-white/30 mt-2 pt-2">= Your Price</div>
                </div>
                
                <div className="text-sm text-gray-300 space-y-2">
                  <div><strong>COB includes:</strong> Equipment, insurance, software, website, marketing</div>
                  <div><strong>Profit:</strong> What you want to earn after expenses</div>
                  <div><strong>Value:</strong> Your experience, style, reputation</div>
                </div>
              </div>
              
              <div className="bg-black/30 rounded-xl p-6">
                <h4 className="text-xl font-bold text-white mb-3">Example Calculation:</h4>
                <div className="text-white space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monthly expenses:</span>
                    <span className="text-yellow-400">$2,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Desired monthly income:</span>
                    <span className="text-yellow-400">$5,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total needed:</span>
                    <span className="text-yellow-400">$7,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sessions per month:</span>
                    <span className="text-yellow-400">10</span>
                  </div>
                  <div className="border-t border-white/30 pt-2 flex justify-between font-bold text-lg">
                    <span>Minimum price per session:</span>
                    <span className="text-green-400">$700</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-blue-300 mb-4">Package Examples</h3>
              
              <div className="space-y-4">
                {[
                  {
                    name: "Basic Package",
                    price: "$500",
                    includes: ["1-hour session", "30 edited photos", "Online gallery", "Print release"],
                    ideal: "Entry-level clients, building portfolio"
                  },
                  {
                    name: "Standard Package",
                    price: "$1,200",
                    includes: ["2-hour session", "60 edited photos", "Online gallery", "Print release", "10 prints (8x10)"],
                    ideal: "Most popular, best value"
                  },
                  {
                    name: "Premium Package",
                    price: "$2,500",
                    includes: ["Full-day coverage", "100+ edited photos", "Online gallery", "Print release", "20x30 canvas", "Custom album"],
                    ideal: "High-end clients, special occasions"
                  }
                ].map((pkg, index) => (
                  <div key={index} className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6 border border-white/10">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="text-xl font-bold text-white">{pkg.name}</h4>
                      <span className="text-2xl font-bold text-green-400">{pkg.price}</span>
                    </div>
                    <div className="mb-4">
                      <div className="text-sm text-gray-400 mb-2">Includes:</div>
                      {pkg.includes.map((item, idx) => (
                        <div key={idx} className="text-white text-sm">✓ {item}</div>
                      ))}
                    </div>
                    <div className="text-sm text-blue-300">💡 {pkg.ideal}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Marketing & Client Acquisition */}
        <section className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">📢 Marketing & Client Acquisition</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                channel: "Instagram",
                cost: "Free",
                roi: "High",
                strategies: [
                  "Post daily (stories + feed)",
                  "Use 30 relevant hashtags",
                  "Engage with local accounts",
                  "Run giveaways/contests",
                  "Reels showing BTS"
                ],
                timeToResults: "3-6 months"
              },
              {
                channel: "Google My Business",
                cost: "Free",
                roi: "Very High",
                strategies: [
                  "Complete profile 100%",
                  "Get 50+ 5-star reviews",
                  "Post weekly updates",
                  "Add portfolio photos",
                  "Respond to all reviews"
                ],
                timeToResults: "2-4 months"
              },
              {
                channel: "Facebook Ads",
                cost: "$300-1,000/month",
                roi: "High",
                strategies: [
                  "Target local area (10-mile radius)",
                  "Retarget website visitors",
                  "Promote mini-sessions",
                  "Test 3-5 ad creatives",
                  "$5-10 per click is normal"
                ],
                timeToResults: "Immediate"
              },
              {
                channel: "Wedding Wire / The Knot",
                cost: "$200-500/month",
                roi: "Medium-High",
                strategies: [
                  "Premium profile",
                  "Get reviews from couples",
                  "Post real weddings",
                  "Respond quickly to inquiries",
                  "Offer special promotions"
                ],
                timeToResults: "1-3 months"
              },
              {
                channel: "Referral Program",
                cost: "$50-200 per referral",
                roi: "Very High",
                strategies: [
                  "Give $50 credit to referrer",
                  "10% discount for referred",
                  "Exclusive offers for past clients",
                  "Make it easy to share",
                  "Automate with email"
                ],
                timeToResults: "Ongoing"
              },
              {
                channel: "SEO & Website",
                cost: "$500-2,000 setup",
                roi: "High (long-term)",
                strategies: [
                  "Blog weekly (tips, sessions)",
                  "Target local keywords",
                  "Fast loading speed",
                  "Mobile-optimized",
                  "Clear call-to-actions"
                ],
                timeToResults: "6-12 months"
              }
            ].map((channel, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-blue-300 mb-2">{channel.channel}</h3>
                <div className="flex justify-between mb-4">
                  <span className="text-yellow-400 text-sm">Cost: {channel.cost}</span>
                  <span className="text-green-400 text-sm">ROI: {channel.roi}</span>
                </div>
                
                <div className="mb-4">
                  <div className="text-sm text-gray-400 mb-2">Strategies:</div>
                  {channel.strategies.map((strategy, idx) => (
                    <div key={idx} className="text-white text-sm mb-1">• {strategy}</div>
                  ))}
                </div>
                
                <div className="text-sm">
                  <span className="text-purple-400">⏱️ Time to results: </span>
                  <span className="text-white">{channel.timeToResults}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Essential Business Tools */}
        <section className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">🛠️ Essential Business Tools</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                category: "Client Management",
                tools: [
                  { name: "HoneyBook", cost: "$40/month", purpose: "CRM, contracts, invoices, workflows" },
                  { name: "Dubsado", cost: "$35/month", purpose: "Client portal, scheduling, payments" },
                  { name: "17hats", cost: "$25/month", purpose: "All-in-one business management" }
                ]
              },
              {
                category: "Gallery Delivery",
                tools: [
                  { name: "Pixieset", cost: "$10-30/month", purpose: "Beautiful galleries, sell prints" },
                  { name: "Pic-Time", cost: "$15-40/month", purpose: "Proofing, sales, client favorites" },
                  { name: "ShootProof", cost: "$10-25/month", purpose: "Galleries, contracts, products" }
                ]
              },
              {
                category: "Editing Software",
                tools: [
                  { name: "Lightroom CC", cost: "$10/month", purpose: "Batch editing, presets, sync" },
                  { name: "Capture One", cost: "$20/month", purpose: "Pro-level editing, tethering" },
                  { name: "Luminar AI", cost: "$79 one-time", purpose: "AI-powered quick edits" }
                ]
              },
              {
                category: "Accounting & Taxes",
                tools: [
                  { name: "QuickBooks", cost: "$30/month", purpose: "Bookkeeping, expense tracking, reports" },
                  { name: "Wave", cost: "Free", purpose: "Invoicing, accounting (basic)" },
                  { name: "Bench", cost: "$200/month", purpose: "Professional bookkeeping service" }
                ]
              },
              {
                category: "Website",
                tools: [
                  { name: "Showit", cost: "$24/month", purpose: "Drag-drop photographer websites" },
                  { name: "Format", cost: "$12-24/month", purpose: "Portfolio-focused websites" },
                  { name: "Squarespace", cost: "$18-33/month", purpose: "All-in-one website builder" }
                ]
              },
              {
                category: "Scheduling",
                tools: [
                  { name: "Calendly", cost: "Free-$12/month", purpose: "Easy client booking" },
                  { name: "Acuity", cost: "$16-50/month", purpose: "Advanced scheduling, payments" },
                  { name: "ScheduleOnce", cost: "$6-10/month", purpose: "Team scheduling, reminders" }
                ]
              }
            ].map((category, index) => (
              <div key={index} className="bg-black/30 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-purple-300 mb-4">{category.category}</h3>
                <div className="space-y-3">
                  {category.tools.map((tool, idx) => (
                    <div key={idx} className="bg-white/5 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-white font-bold">{tool.name}</span>
                        <span className="text-green-400 text-sm">{tool.cost}</span>
                      </div>
                      <div className="text-gray-300 text-sm">{tool.purpose}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Legal & Business Setup */}
        <section className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">⚖️ Legal & Business Setup</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-300 mb-4">Business Structure</h3>
              <div className="space-y-4">
                {[
                  {
                    type: "Sole Proprietorship",
                    pros: "Easy to set up, minimal paperwork, no separate taxes",
                    cons: "Personal liability, harder to get loans",
                    cost: "Free-$100",
                    bestFor: "Starting out, side hustle"
                  },
                  {
                    type: "LLC (Recommended)",
                    pros: "Protects personal assets, tax flexibility, professional",
                    cons: "State filing fees, annual reports",
                    cost: "$100-500 setup, $50-300/year",
                    bestFor: "Full-time photographers"
                  },
                  {
                    type: "S-Corp",
                    pros: "Tax savings on high income, employee benefits",
                    cons: "Complex accounting, payroll requirements",
                    cost: "$500-1,000 setup, $1,000+/year",
                    bestFor: "Earning $80k+ annually"
                  }
                ].map((structure, index) => (
                  <div key={index} className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl p-6 border border-white/10">
                    <h4 className="text-xl font-bold text-white mb-3">{structure.type}</h4>
                    <div className="space-y-2 text-sm mb-3">
                      <div><span className="text-green-400">✅ Pros:</span> <span className="text-white">{structure.pros}</span></div>
                      <div><span className="text-red-400">❌ Cons:</span> <span className="text-white">{structure.cons}</span></div>
                      <div><span className="text-yellow-400">💰 Cost:</span> <span className="text-white">{structure.cost}</span></div>
                    </div>
                    <div className="text-purple-300">💡 Best for: {structure.bestFor}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-blue-300 mb-4">Essential Legal Documents</h3>
              <div className="space-y-4">
                {[
                  {
                    doc: "Photography Contract",
                    why: "Protects you from non-payment, scope creep, cancellations",
                    includes: "Service details, pricing, cancellation policy, usage rights",
                    template: "HoneyBook, The Law Tog ($150-300)"
                  },
                  {
                    doc: "Model Release",
                    why: "Allows you to use photos for marketing, portfolio, stock",
                    includes: "Consent for specific uses, social media, advertising",
                    template: "Free online, customize for your needs"
                  },
                  {
                    doc: "Copyright Notice",
                    why: "Establishes you own the images, not the client",
                    includes: "Your ownership, print release terms, restrictions",
                    template: "Include in contract"
                  },
                  {
                    doc: "Property Release",
                    why: "Required for commercial use of private property photos",
                    includes: "Property owner consent, usage rights",
                    template: "Free online templates"
                  }
                ].map((doc, index) => (
                  <div key={index} className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-white mb-2">{doc.doc}</h4>
                    <div className="space-y-2 text-sm">
                      <div><span className="text-blue-300">Why:</span> <span className="text-gray-300">{doc.why}</span></div>
                      <div><span className="text-green-300">Includes:</span> <span className="text-gray-300">{doc.includes}</span></div>
                      <div><span className="text-purple-300">Template:</span> <span className="text-gray-300">{doc.template}</span></div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6 mt-6">
                <h4 className="text-lg font-bold text-red-300 mb-3">⚠️ Important: Insurance</h4>
                <div className="text-white text-sm space-y-2">
                  <div><strong>General Liability:</strong> $300-600/year (protects against injury, property damage)</div>
                  <div><strong>Equipment Insurance:</strong> $200-500/year (covers theft, damage to cameras/gear)</div>
                  <div><strong>Recommended:</strong> State Farm, The Hartford, Insureon</div>
                  <div className="text-yellow-300 mt-3">💡 Many venues require proof of insurance!</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client Experience */}
        <section className="bg-white/10 backdrop-blur-md rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-white mb-6">⭐ Creating an Amazing Client Experience</h2>
          
          <div className="space-y-6">
            {[
              {
                phase: "Inquiry → Booking",
                goal: "Convert 50%+ of inquiries to bookings",
                steps: [
                  "Respond within 1 hour (or auto-responder)",
                  "Personalized response (use their name, reference their event)",
                  "Send pricing guide & portfolio",
                  "Schedule 15-min consultation call",
                  "Send contract & invoice immediately after call"
                ]
              },
              {
                phase: "Pre-Session",
                goal: "Clients feel prepared and excited",
                steps: [
                  "Send welcome email with what to expect",
                  "Location suggestions & outfit tips",
                  "Questionnaire about preferences",
                  "Reminder 48 hours before",
                  "Final reminder 24 hours before with location & parking"
                ]
              },
              {
                phase: "Session Day",
                goal: "Exceed expectations, create WOW moment",
                steps: [
                  "Arrive 15 minutes early",
                  "Bring water, snacks, emergency kit",
                  "Make them feel comfortable (music, jokes, posing help)",
                  "Show them previews on camera LCD",
                  "End with excitement about final photos"
                ]
              },
              {
                phase: "Post-Session",
                goal: "Fast delivery, encourage sharing",
                steps: [
                  "Send sneak peek within 24 hours (2-3 photos on social)",
                  "Full gallery in 2-3 weeks (no more than 4 weeks!)",
                  "Personalized delivery message",
                  "Encourage reviews & referrals",
                  "Follow up in 1 month asking how they're enjoying photos"
                ]
              }
            ].map((phase, index) => (
              <div key={index} className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-6 border border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white">{phase.phase}</h3>
                  <span className="text-green-400 text-sm">🎯 {phase.goal}</span>
                </div>
                <div className="space-y-2">
                  {phase.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start">
                      <span className="text-blue-400 mr-3">{idx + 1}.</span>
                      <span className="text-white">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-6 mt-8">
            <h3 className="text-xl font-bold text-yellow-300 mb-3">💎 Pro Tip: Under-promise, Over-deliver</h3>
            <div className="text-white space-y-2">
              <div>✓ Say gallery in 4 weeks, deliver in 2 weeks</div>
              <div>✓ Promise 50 photos, deliver 60-70</div>
              <div>✓ Add unexpected bonus (print, digital download, extra retouching)</div>
              <div className="text-yellow-300 mt-3">This creates raving fans who refer you constantly!</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
