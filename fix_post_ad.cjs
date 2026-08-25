const fs = require('fs');
let content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

// Replace the Banking details with Payment Methods Checkboxes
const oldBankingSection = `                {/* Banking & UPI Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-neutral-300 block">Your UPI ID (VPA):</label>
                    <input
                      type="text"
                      value={newOfferUpi}
                      onChange={(e) => setNewOfferUpi(e.target.value)}
                      placeholder="name@okaxis"
                      className="w-full bg-[#05070a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-neutral-300 block">Bank Name (For IMPS/RTGS):</label>
                    <input
                      type="text"
                      value={newOfferBank}
                      onChange={(e) => setNewOfferBank(e.target.value)}
                      placeholder="HDFC Bank / ICICI / SBI"
                      className="w-full bg-[#05070a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>`;

const newBankingSection = `                {/* Select Payment Methods */}
                <div className="space-y-3">
                  <label className="text-xs text-neutral-300 block">Accepted Payment Methods (from Settings):</label>
                  {savedPaymentMethods.length === 0 ? (
                    <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-[11px] text-yellow-300 font-mono">
                      No saved payment methods. Please add them in Settings.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {savedPaymentMethods.map(pm => (
                        <label key={pm.id} className="flex items-start gap-3 p-3 rounded-xl border border-white/[0.08] bg-[#05070a] cursor-pointer hover:bg-white/[0.02]">
                          <input 
                            type="checkbox" 
                            className="mt-0.5 accent-emerald-500 rounded"
                            checked={newOfferMethods.includes(pm.type)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewOfferMethods(prev => [...prev, pm.type]);
                              } else {
                                setNewOfferMethods(prev => prev.filter(m => m !== pm.type));
                              }
                            }}
                          />
                          <div>
                            <div className="text-xs font-bold text-white">{pm.type}</div>
                            <div className="text-[10px] text-neutral-400 mt-1">{pm.accountName} • {pm.details}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </div>`;

content = content.replace(oldBankingSection, newBankingSection);
fs.writeFileSync('src/components/MerchantApp.tsx', content);
