const fs = require('fs');
const content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

const settingsTabCode = `
        {/* ========================================================================= */}
        {/* TAB 6: SETTINGS */}
        {/* ========================================================================= */}
        {activeTab === 'settings' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              
              {/* Profile & Identity Settings */}
              <div className="lg:col-span-2 space-y-5">
                <div className="p-5 sm:p-6 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl space-y-5">
                  <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                    <User className="w-5 h-5 text-emerald-400" />
                    <span>Profile &amp; Identity Verification</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                    <div className="p-4 rounded-2xl bg-[#05070a] border border-white/[0.08] space-y-1">
                      <span className="text-neutral-400 text-[10px] uppercase tracking-wider">KYC Status</span>
                      <div className="flex items-center gap-2 text-emerald-400 font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Level 3 Verified</span>
                      </div>
                      <span className="text-neutral-300 block text-[10px]">Max Limits Unlocked</span>
                    </div>
                    
                    <div className="p-4 rounded-2xl bg-[#05070a] border border-white/[0.08] space-y-1">
                      <span className="text-neutral-400 text-[10px] uppercase tracking-wider">Trading Pseudonym</span>
                      <div className="text-sm font-bold text-white">{user.displayName}</div>
                      <button className="text-[10px] text-emerald-400 hover:underline">Request Change</button>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-white font-bold">Two-Factor Authentication (2FA)</div>
                        <div className="text-[10px] text-neutral-400">Secure escrow releases via Google Authenticator</div>
                      </div>
                      <button className="px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white font-bold border border-white/10 transition-colors">
                        Enabled
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-white font-bold">Anti-Phishing Code</div>
                        <div className="text-[10px] text-neutral-400">Protects official emails from spoofing</div>
                      </div>
                      <button className="px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors">
                        Configure
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl space-y-5">
                  <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-emerald-400" />
                    <span>Trading Preferences</span>
                  </h3>
                  
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#05070a] border border-white/[0.06]">
                      <div>
                        <div className="text-white font-bold">Default Fiat Currency</div>
                        <div className="text-[10px] text-neutral-400">Indian Rupee (INR)</div>
                      </div>
                      <span className="px-2 py-1 rounded bg-white/[0.06] text-neutral-300">INR</span>
                    </div>

                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#05070a] border border-white/[0.06]">
                      <div>
                        <div className="text-white font-bold">Automated Order Receipts</div>
                        <div className="text-[10px] text-neutral-400">Receive PDF invoices for settled escrows</div>
                      </div>
                      <div className="w-10 h-5 rounded-full bg-emerald-500/30 flex items-center p-0.5 border border-emerald-500/50">
                        <div className="w-4 h-4 rounded-full bg-emerald-400 transform translate-x-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Support & Legal */}
              <div className="space-y-5">
                <div className="p-5 sm:p-6 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl space-y-5">
                  <h3 className="text-base font-bold font-mono text-white flex items-center gap-2">
                    <LifeBuoy className="w-4 h-4 text-emerald-400" />
                    <span>Support &amp; Escalation</span>
                  </h3>
                  
                  <div className="space-y-3 font-mono text-xs">
                    <button className="w-full p-3.5 rounded-xl bg-[#05070a] border border-white/[0.06] hover:border-white/20 transition-colors flex items-center justify-between text-left">
                      <div>
                        <span className="text-white font-bold block">Live Escrow Dispute</span>
                        <span className="text-[10px] text-neutral-400">Avg response: <span className="text-emerald-400">&lt; 3 mins</span></span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-neutral-500" />
                    </button>

                    <button className="w-full p-3.5 rounded-xl bg-[#05070a] border border-white/[0.06] hover:border-white/20 transition-colors flex items-center justify-between text-left">
                      <div>
                        <span className="text-white font-bold block">OTC Block Desk</span>
                        <span className="text-[10px] text-neutral-400">For tickets &gt; ₹50L INR</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-neutral-500" />
                    </button>
                    
                    <button className="w-full p-3.5 rounded-xl bg-[#05070a] border border-white/[0.06] hover:border-white/20 transition-colors flex items-center justify-between text-left">
                      <div>
                        <span className="text-white font-bold block">API Documentation</span>
                        <span className="text-[10px] text-neutral-400">Automated Webhooks</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-neutral-500" />
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] text-xs font-mono text-neutral-400 space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-white/[0.05]">
                    <span>App Version</span>
                    <span className="text-white">v3.14.0 (Enterprise)</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/[0.05]">
                    <span>Terms of Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span>PMLA Compliance</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}
`;

const updatedContent = content.replace('      </main>', settingsTabCode + '\n      </main>');
fs.writeFileSync('src/components/MerchantApp.tsx', updatedContent);
