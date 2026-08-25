const fs = require('fs');
let content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

const stateToAdd = `
  // Vault Withdrawal State
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [withdrawalAddress, setWithdrawalAddress] = useState('');
  const [withdrawalLoading, setWithdrawalLoading] = useState(false);
  const [withdrawalSuccess, setWithdrawalSuccess] = useState(false);

  const handleRequestWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault();
    setWithdrawalLoading(true);
    const { DatabaseService } = await import('../lib/supabase');
    const success = await DatabaseService.submitWithdrawal({
      user_id: user.id,
      asset: 'USDT',
      amount: Number(withdrawalAmount),
      destination_address: withdrawalAddress,
      status: 'PROCESSING'
    });
    
    setWithdrawalLoading(false);
    if (success) {
      setWithdrawalSuccess(true);
      setWithdrawalAmount('');
      setWithdrawalAddress('');
      setTimeout(() => setWithdrawalSuccess(false), 4000);
    }
  };
`;

content = content.replace(/(const \[kyc2Phone, setKyc2Phone\] = useState\(''\);)/, stateToAdd + '\n$1');

const oldVaultPanel = `<div className="p-5 sm:p-6 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl space-y-4">
                <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                  <Database className="w-5 h-5 text-emerald-400" />
                  <span>Settlement Architecture</span>
                </h3>
                <div className="p-4 rounded-2xl bg-[#05070a] border border-white/[0.08] space-y-3 font-mono text-xs">
                  <div className="flex justify-between items-center text-neutral-300">
                    <span>Active Custody Lock</span>
                    <span className="font-bold text-white text-[10px] bg-white/[0.04] px-2 py-0.5 rounded">Cold / Deep Vaults</span>
                  </div>
                  <div className="flex justify-between items-center text-neutral-300">
                    <span>Geographic Distribution</span>
                    <span className="font-bold text-white text-[10px] bg-white/[0.04] px-2 py-0.5 rounded">SG / IN / CH</span>
                  </div>
                  <div className="flex justify-between items-center text-neutral-300">
                    <span>Audit Mechanism</span>
                    <span className="font-bold text-emerald-400 text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Continuous ZK</span>
                  </div>
                </div>
              </div>`;

const newVaultPanel = `<div className="p-5 sm:p-6 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl space-y-4">
                <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                  <ArrowUpRight className="w-5 h-5 text-emerald-400" />
                  <span>Withdraw USDT</span>
                </h3>
                {withdrawalSuccess ? (
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Withdrawal request submitted! Pending Admin approval.</span>
                  </div>
                ) : (
                  <form onSubmit={handleRequestWithdrawal} className="space-y-4 font-mono text-xs">
                    <div>
                      <label className="block text-neutral-300 mb-1">Amount (USDT)</label>
                      <input 
                        type="number" 
                        required 
                        min="10"
                        value={withdrawalAmount}
                        onChange={e => setWithdrawalAmount(e.target.value)}
                        placeholder="Min 10 USDT" 
                        className="w-full bg-[#05070a] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-white/30"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-300 mb-1">Destination Address (TRC-20)</label>
                      <input 
                        type="text" 
                        required 
                        value={withdrawalAddress}
                        onChange={e => setWithdrawalAddress(e.target.value)}
                        placeholder="T..." 
                        className="w-full bg-[#05070a] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-white/30"
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={withdrawalLoading}
                      className="w-full py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold transition-all"
                    >
                      {withdrawalLoading ? 'Processing...' : 'Request Withdrawal'}
                    </button>
                    <p className="text-[9px] text-neutral-500 mt-2 leading-tight">All withdrawals are subject to manual administrative review and AML compliance checks before broadcasing on-chain.</p>
                  </form>
                )}
              </div>`;

const escapeRegex = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
content = content.replace(new RegExp(escapeRegex(oldVaultPanel.replace(/\\/g, ''))), newVaultPanel);
fs.writeFileSync('src/components/MerchantApp.tsx', content);
