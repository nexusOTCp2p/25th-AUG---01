const fs = require('fs');
let content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

const myAdsSection = `
              {/* ========================================================= */}
              {/* MY ADVERTISEMENTS (Col 12) */}
              {/* ========================================================= */}
              <div className="lg:col-span-12 p-5 sm:p-6 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold font-mono text-white">My Active Advertisements</h3>
                    <p className="text-xs font-mono text-neutral-300">Toggle your P2P ads online/offline</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {offers.filter(o => o.merchantId === user.id).length === 0 ? (
                    <div className="col-span-full p-6 text-center text-xs font-mono text-neutral-500 border border-dashed border-white/10 rounded-xl">
                      You have not posted any active advertisements.
                    </div>
                  ) : (
                    offers.filter(o => o.merchantId === user.id).map(offer => (
                      <div key={offer.id} className="p-4 rounded-xl bg-[#05070a] border border-white/10 flex flex-col gap-3 font-mono">
                         <div className="flex justify-between items-start">
                           <div className="text-sm font-bold text-white flex items-center gap-2">
                             <span className={offer.tradeType === 'SELL' ? 'text-rose-400' : 'text-emerald-400'}>{offer.tradeType}</span> 
                             USDT
                           </div>
                           <button 
                             onClick={async () => {
                               const newStatus = offer.isOnline === false ? true : false;
                               const res = await DatabaseService.toggleAdStatus(offer.id, newStatus, user.id);
                               if (res) {
                                 setOffers(prev => prev.map(o => o.id === offer.id ? { ...o, isOnline: newStatus } : o));
                                 refreshUserData();
                               }
                             }}
                             className={\`px-3 py-1 text-xs rounded-lg font-bold transition-colors \${offer.isOnline !== false ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20' : 'bg-neutral-800 text-neutral-400 border border-neutral-600 hover:bg-neutral-700'}\`}
                           >
                             {offer.isOnline !== false ? 'ONLINE' : 'OFFLINE'}
                           </button>
                         </div>
                         <div className="grid grid-cols-2 gap-2 text-xs">
                           <div className="text-neutral-400">Rate</div>
                           <div className="text-right text-white font-bold">₹{offer.fiatPrice}</div>
                           <div className="text-neutral-400">Available</div>
                           <div className="text-right text-white">{offer.availableAmount} USDT</div>
                           <div className="text-neutral-400">Limits</div>
                           <div className="text-right text-white">₹{offer.minLimit} - ₹{offer.maxLimit}</div>
                         </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
`;

// Insert it right before the Recent Transactions section
const searchString = `              {/* ========================================================= */}
              {/* CARD 4: RECENT TRANSACTIONS & ESCROW HISTORY (Col 12) */}
              {/* ========================================================= */}`;

content = content.replace(searchString, myAdsSection + "\n" + searchString);

fs.writeFileSync('src/components/MerchantApp.tsx', content);
