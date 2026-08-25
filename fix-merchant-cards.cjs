const fs = require('fs');
const path = 'src/components/MerchantApp.tsx';
let content = fs.readFileSync(path, 'utf8');

const oldCardsFind = `<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                                                
                        {/* Merchant */}
                        <div className="lg:col-span-3 flex items-start gap-3">
                          <div 
                            className="w-9 h-9 rounded-xl border flex items-center justify-center font-mono font-bold text-xs shrink-0"
                            style={{ backgroundColor: \`\${theme.primaryHex}15\`, borderColor: \`\${theme.primaryHex}35\`, color: theme.primaryHex }}
                          >
                            {offer.merchantAvatar}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-sm font-bold text-white truncate">{offer.merchantName}</span>
                              <ShieldCheck className={\`w-3.5 h-3.5 shrink-0 \${theme.textAccentClass}\`} />
                            </div>
                            <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-300 mt-0.5">
                              <span>{offer.tradesCount} orders</span>
                              <span>·</span>
                              <span className="text-emerald-400 font-semibold">{offer.completionRate}% completion</span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-mono text-neutral-300 mt-0.5">
                              <Clock className="w-3 h-3 text-neutral-300" />
                              <span>Avg {offer.avgReleaseTimeMinutes}m</span>
                              <span>·</span>
                              <span className="text-neutral-300 font-medium">\${(offer.depositBondLockedUsd / 1000).toFixed(0)}k Bond</span>
                            </div>
                          </div>
                        </div>

                        {/* Unit Price */}
                        <div className="lg:col-span-2 flex flex-col justify-center font-mono">
                          <span className="text-xs text-neutral-300 lg:hidden">Price:</span>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-base font-extrabold text-white">
                              ₹{offer.pricePerUnit.toFixed(2)}
                            </span>
                            <span className={\`text-[10px] font-semibold \${offer.marketPriceDeltaPercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}\`}>
                              {offer.marketPriceDeltaPercent >= 0 ? '+' : ''}{offer.marketPriceDeltaPercent}%
                            </span>
                          </div>
                          <span className="text-[10px] text-neutral-300">1 USDT = ₹{offer.pricePerUnit.toFixed(2)} INR</span>
                        </div>

                        {/* Available Amount */}
                        <div className="lg:col-span-2 flex flex-col justify-center font-mono">
                          <span className="text-xs text-neutral-300 lg:hidden">Available:</span>
                          <span className="text-xs font-bold text-neutral-200">
                            {offer.availableAmount.toLocaleString()} USDT
                          </span>
                          <span className="text-[10px] text-neutral-300">
                            ~₹{(offer.availableAmount * offer.pricePerUnit).toLocaleString('en-IN', { maximumFractionDigits: 0 })} INR
                          </span>
                        </div>

                        {/* Limits */}
                        <div className="lg:col-span-2 flex flex-col justify-center font-mono">
                          <span className="text-xs text-neutral-300 lg:hidden">Limits:</span>
                          <span className="text-xs text-neutral-200">
                            ₹{offer.minLimitFiat.toLocaleString('en-IN')} - ₹{offer.maxLimitFiat.toLocaleString('en-IN')}
                          </span>
                        </div>

                        {/* Payment Rails */}
                        <div className="lg:col-span-2 flex flex-wrap gap-1 items-center">
                          <span className="text-xs text-neutral-300 font-mono w-full lg:hidden">Rails:</span>
                          {offer.paymentMethods.map((pm) => (
                            <span
                              key={pm}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-neutral-300 border border-white/[0.06]"
                            >
                              {pm.split(' ')[0]}
                            </span>
                          ))}
                        </div>

                        {/* Action */}
                        <div className="lg:col-span-1 flex justify-end">
                          <button
                            onClick={() => handleSelectOffer(offer)}
                            className={\`w-full lg:w-auto px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 active:scale-98 \${
                              selectedTradeType === 'BUY'
                                ? \`\${theme.btnPrimaryClass} \${theme.btnPrimaryHoverClass}\`
                                : 'bg-rose-500 text-white hover:bg-rose-400 shadow-sm shadow-rose-500/20'
                            }\`}
                          >
                            <Lock className="w-3 h-3" />
                            <span>{selectedTradeType}</span>
                          </button>
                        </div>
                      </div>`;

const newCardsAdd = `<div className="flex flex-col lg:grid lg:grid-cols-12 gap-4 lg:items-center">
                        
                        {/* Merchant Col */}
                        <div className="w-full lg:col-span-3 flex items-start gap-3">
                          <div 
                            className="w-9 h-9 rounded-xl border flex items-center justify-center font-mono font-bold text-xs shrink-0"
                            style={{ backgroundColor: \`\${theme.primaryHex}15\`, borderColor: \`\${theme.primaryHex}35\`, color: theme.primaryHex }}
                          >
                            {offer.merchantAvatar}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-sm font-bold text-white truncate">{offer.merchantName}</span>
                              <ShieldCheck className={\`w-3.5 h-3.5 shrink-0 \${theme.textAccentClass}\`} />
                            </div>
                            <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-300 mt-0.5">
                              <span>{offer.tradesCount} orders</span>
                              <span>·</span>
                              <span className="text-emerald-400 font-semibold">{offer.completionRate}% completion</span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-mono text-neutral-300 mt-0.5">
                              <Clock className="w-3 h-3 text-neutral-300" />
                              <span>Avg {offer.avgReleaseTimeMinutes}m</span>
                              <span>·</span>
                              <span className="text-neutral-300 font-medium">\${(offer.depositBondLockedUsd / 1000).toFixed(0)}k Bond</span>
                            </div>
                          </div>
                        </div>

                        {/* Details Grid: Left and Right on Mobile, Inline on Desktop */}
                        <div className="w-full grid grid-cols-2 gap-y-4 gap-x-3 lg:contents pt-3 pb-2 lg:p-0 border-y border-white/[0.04] lg:border-none">
                          {/* Unit Price */}
                          <div className="lg:col-span-2 flex flex-col justify-center font-mono">
                            <span className="text-[10px] text-neutral-400 lg:hidden mb-1">Price</span>
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-sm lg:text-base font-extrabold text-white">
                                ₹{offer.pricePerUnit.toFixed(2)}
                              </span>
                              <span className={\`text-[10px] font-semibold \${offer.marketPriceDeltaPercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}\`}>
                                {offer.marketPriceDeltaPercent >= 0 ? '+' : ''}{offer.marketPriceDeltaPercent}%
                              </span>
                            </div>
                            <span className="text-[10px] text-neutral-300">1 USDT = ₹{offer.pricePerUnit.toFixed(2)} INR</span>
                          </div>

                          {/* Available Amount */}
                          <div className="lg:col-span-2 flex flex-col justify-center font-mono">
                            <span className="text-[10px] text-neutral-400 lg:hidden mb-1">Available</span>
                            <span className="text-xs font-bold text-neutral-200">
                              {offer.availableAmount.toLocaleString()} USDT
                            </span>
                            <span className="text-[10px] text-neutral-300">
                              ~₹{(offer.availableAmount * offer.pricePerUnit).toLocaleString('en-IN', { maximumFractionDigits: 0 })} INR
                            </span>
                          </div>

                          {/* Limits */}
                          <div className="lg:col-span-2 flex flex-col justify-center font-mono">
                            <span className="text-[10px] text-neutral-400 lg:hidden mb-1">Limits</span>
                            <span className="text-xs text-neutral-200">
                              ₹{offer.minLimitFiat.toLocaleString('en-IN')} - ₹{offer.maxLimitFiat.toLocaleString('en-IN')}
                            </span>
                          </div>

                          {/* Payment Rails */}
                          <div className="lg:col-span-2 flex flex-col justify-center font-mono">
                            <span className="text-[10px] text-neutral-400 lg:hidden mb-1">Rails</span>
                            <div className="flex flex-wrap gap-1 items-center">
                              {offer.paymentMethods.map((pm) => (
                                <span 
                                  key={pm}
                                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-neutral-300 border border-white/[0.06]"
                                >
                                  {pm.split(' ')[0]}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Action */}
                        <div className="w-full lg:col-span-1 flex items-center justify-end gap-2 mt-1 lg:mt-0">
                          <button
                            onClick={() => {
                              setActiveTab('chats');
                            }}
                            className="p-2 lg:p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-neutral-300 transition-colors shrink-0"
                            title="Chat with Merchant"
                          >
                            <MessageCircle className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
                          </button>
                          <button
                            onClick={() => handleSelectOffer(offer)}
                            className={\`w-full lg:w-auto px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 active:scale-98 \${
                              selectedTradeType === 'BUY'
                                ? \`\${theme.btnPrimaryClass} \${theme.btnPrimaryHoverClass}\`
                                : 'bg-rose-500 text-white hover:bg-rose-400 shadow-sm shadow-rose-500/20'
                            }\`}
                          >
                            <Lock className="w-3 h-3" />
                            <span>{selectedTradeType}</span>
                          </button>
                        </div>
                      </div>`;

if (content.includes(oldCardsFind)) {
    content = content.replace(oldCardsFind, newCardsAdd);
    fs.writeFileSync(path, content);
    console.log('Ad cards updated in MerchantApp');
} else {
    console.log('Failed to find old card block in MerchantApp');
}
