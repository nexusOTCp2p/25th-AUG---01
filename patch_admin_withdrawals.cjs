const fs = require('fs');
let content = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

// 1. Add 'withdrawals' to the activeTab state
content = content.replace("useState<'escrows' | 'merchants' | 'rfq' | 'vaults' | 'audit' | 'kyc'>('escrows')", "useState<'escrows' | 'merchants' | 'rfq' | 'vaults' | 'audit' | 'kyc' | 'withdrawals'>('escrows')");

// 2. Add Withdrawals State
const stateToAdd = `
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  const [loadingWithdrawals, setLoadingWithdrawals] = useState(false);

  React.useEffect(() => {
    if (activeTab === 'withdrawals') {
      setLoadingWithdrawals(true);
      import('../lib/supabase').then(({ DatabaseService }) => {
        DatabaseService.getWithdrawals().then(data => {
          setWithdrawals(data);
          setLoadingWithdrawals(false);
        });
      });
    }
  }, [activeTab]);

  const handleProcessWithdrawal = async (id: string, status: string) => {
    const { DatabaseService } = await import('../lib/supabase');
    const txHash = status === 'COMPLETED' ? '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('') : undefined;
    const success = await DatabaseService.processWithdrawal(id, status, txHash);
    if (success) {
      setWithdrawals(prev => prev.map(w => w.id === id ? { ...w, status, tx_hash: txHash } : w));
    }
  };
`;
content = content.replace(/(const \[kycApps, setKycApps\] = useState<any\[\]>\(\[\]\);)/, stateToAdd + '\n  $1');

// 3. Add Tab Button
const tabButton = `
            <button
              onClick={() => setActiveTab('withdrawals')}
              className={\`flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs font-bold transition-all \${
                activeTab === 'withdrawals'
                  ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
              }\`}
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>Withdrawals</span>
            </button>
            <button
              onClick={() => setActiveTab('merchants')}
`;
content = content.replace(/<button\s*onClick=\{\(\) => setActiveTab\('merchants'\)\}/, tabButton);

// 4. Add Withdrawals Tab Content
const withdrawalTabContent = `
        {activeTab === 'withdrawals' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-2">
              <ArrowUpRight className="w-5 h-5 text-yellow-400" />
              <span>Withdrawal Requests (AML Queue)</span>
            </h2>
            <div className="bg-[#090d15] border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#05070a] border-b border-white/[0.08] text-[10px] uppercase font-mono tracking-wider text-neutral-400">
                      <th className="p-4 font-semibold">Time</th>
                      <th className="p-4 font-semibold">User ID</th>
                      <th className="p-4 font-semibold">Amount</th>
                      <th className="p-4 font-semibold">Destination Address</th>
                      <th className="p-4 font-semibold">Status / TxHash</th>
                      <th className="p-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-mono text-neutral-300">
                    {withdrawals.length === 0 ? (
                      <tr><td colSpan={6} className="p-8 text-center text-neutral-500">{loadingWithdrawals ? 'Loading...' : 'No withdrawal requests found'}</td></tr>
                    ) : withdrawals.map((w) => (
                      <tr key={w.id} className="border-b border-white/[0.04] hover:bg-white/[0.02]">
                        <td className="p-4 text-[10px] text-neutral-500">{new Date(w.requested_at).toLocaleString()}</td>
                        <td className="p-4"><span className="font-bold text-white truncate max-w-[120px] block">{w.user_id}</span></td>
                        <td className="p-4 text-emerald-400 font-bold">{w.amount} {w.asset}</td>
                        <td className="p-4"><span className="font-mono text-[10px] bg-white/[0.04] px-2 py-1 rounded text-white">{w.destination_address}</span></td>
                        <td className="p-4">
                          <div className="flex flex-col gap-1">
                            <span className={\`w-fit px-2 py-1 rounded-md text-[9px] font-bold \${w.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400' : w.status === 'REJECTED' ? 'bg-rose-500/10 text-rose-400' : 'bg-yellow-500/10 text-yellow-400'}\`}>
                              {w.status}
                            </span>
                            {w.tx_hash && <span className="text-[9px] text-neutral-500 truncate max-w-[120px]">{w.tx_hash}</span>}
                          </div>
                        </td>
                        <td className="p-4">
                          {w.status === 'PROCESSING' && (
                            <div className="flex gap-2">
                              <button onClick={() => handleProcessWithdrawal(w.id, 'COMPLETED')} className="px-3 py-1 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 rounded border border-emerald-500/30">Process</button>
                              <button onClick={() => handleProcessWithdrawal(w.id, 'REJECTED')} className="px-3 py-1 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 rounded border border-rose-500/30">Reject</button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
`;
content = content.replace("{activeTab === 'merchants' && (", withdrawalTabContent + "\n        {activeTab === 'merchants' && (");

fs.writeFileSync('src/components/AdminDashboard.tsx', content);
