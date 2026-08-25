const fs = require('fs');
let content = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

// 1. Add 'ads' to activeTab state
content = content.replace("useState<'escrows' | 'merchants' | 'rfq' | 'vaults' | 'audit' | 'kyc' | 'withdrawals' | 'chats'>('escrows')", "useState<'escrows' | 'merchants' | 'rfq' | 'vaults' | 'audit' | 'kyc' | 'withdrawals' | 'chats' | 'ads'>('escrows')");

// 2. State for Ads and Escrows
const stateToAdd = `
  // Admin Ads State
  const [adsList, setAdsList] = useState<any[]>([]);
  const [loadingAds, setLoadingAds] = useState(false);
  const [editingAdId, setEditingAdId] = useState<string | null>(null);
  const [editAdData, setEditAdData] = useState<any>({});

  // Admin Escrows State
  const [escrowsList, setEscrowsList] = useState<any[]>([]);
  const [loadingEscrows, setLoadingEscrows] = useState(false);
  const [editingEscrowId, setEditingEscrowId] = useState<string | null>(null);
  const [editEscrowData, setEditEscrowData] = useState<any>({});

  React.useEffect(() => {
    if (activeTab === 'ads') {
      setLoadingAds(true);
      import('../lib/supabase').then(({ DatabaseService }) => {
        DatabaseService.getAdminMarketOffers().then(ads => {
          setAdsList(ads);
          setLoadingAds(false);
        });
      });
    }
  }, [activeTab]);

  React.useEffect(() => {
    if (activeTab === 'escrows') {
      setLoadingEscrows(true);
      import('../lib/supabase').then(({ DatabaseService }) => {
        DatabaseService.getAdminEscrows().then(escrows => {
          setEscrowsList(escrows);
          setLoadingEscrows(false);
        });
      });
    }
  }, [activeTab]);

  const handleSaveAdEdit = async () => {
    if (!editingAdId) return;
    const { DatabaseService } = await import('../lib/supabase');
    const success = await DatabaseService.updateAdminMarketOffer(editingAdId, editAdData);
    if (success) {
      setAdsList(prev => prev.map(a => a.id === editingAdId ? { ...a, ...editAdData } : a));
      setEditingAdId(null);
      setEditAdData({});
    }
  };

  const handleDeleteAd = async (id: string) => {
    if (!confirm('Are you sure you want to delete this advertisement?')) return;
    const { DatabaseService } = await import('../lib/supabase');
    const success = await DatabaseService.deleteAdminMarketOffer(id);
    if (success) {
      setAdsList(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleSaveEscrowEdit = async () => {
    if (!editingEscrowId) return;
    const { DatabaseService } = await import('../lib/supabase');
    const success = await DatabaseService.updateAdminEscrow(editingEscrowId, editEscrowData);
    if (success) {
      setEscrowsList(prev => prev.map(e => e.id === editingEscrowId ? { ...e, ...editEscrowData } : e));
      setEditingEscrowId(null);
      setEditEscrowData({});
    }
  };
`;
content = content.replace(/(const \[usersList, setUsersList\] = useState<any\[\]>\(\[\]\);)/, stateToAdd + '\n  $1');

// 3. Add Ads Tab Button (repurpose 'rfq' into 'Ads')
content = content.replace(/<button\s*onClick=\{\(\) => setActiveTab\('rfq'\)\}[\s\S]*?<span>OTC Block RFQs<\/span>\s*<\/button>/, `
            <button
              onClick={() => setActiveTab('ads')}
              className={\`flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs font-bold transition-all \${
                activeTab === 'ads'
                  ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
              }\`}
            >
              <Database className="w-4 h-4" />
              <span>Advertisements</span>
            </button>
`);

// 4. Create Ads Tab Content (replace old RFQ content)
const newAdsTabContent = `
        {activeTab === 'ads' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-yellow-400" />
              <span>Global Market Advertisements</span>
            </h2>
            
            <div className="bg-[#090d15] border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#05070a] border-b border-white/[0.08] text-[10px] uppercase font-mono tracking-wider text-neutral-400">
                      <th className="p-4 font-semibold">Ad Info</th>
                      <th className="p-4 font-semibold">Pricing</th>
                      <th className="p-4 font-semibold">Limits & Amt</th>
                      <th className="p-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-mono text-neutral-300">
                    {adsList.length === 0 ? (
                      <tr><td colSpan={4} className="p-8 text-center text-neutral-500">{loadingAds ? 'Loading...' : 'No ads found'}</td></tr>
                    ) : adsList.map((a) => (
                      <tr key={a.id} className="border-b border-white/[0.04] hover:bg-white/[0.02]">
                        <td className="p-4">
                          <span className={\`px-2 py-1 rounded text-[10px] font-bold \${a.trade_type === 'SELL' ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}\`}>{a.trade_type} {a.asset}</span>
                          <div className="mt-1 text-[10px] text-neutral-500">By: {a.merchant_name}</div>
                        </td>
                        <td className="p-4">
                          {editingAdId === a.id ? (
                            <input type="number" value={editAdData.price_per_unit || ''} onChange={e => setEditAdData({...editAdData, price_per_unit: Number(e.target.value)})} className="w-24 bg-[#05070a] border border-white/10 rounded px-2 py-1 text-white" />
                          ) : (
                            <span className="font-bold text-white">{a.price_per_unit} {a.fiat_currency}</span>
                          )}
                        </td>
                        <td className="p-4">
                           {editingAdId === a.id ? (
                             <div className="flex flex-col gap-1">
                               <input type="number" placeholder="Available" value={editAdData.available_amount || ''} onChange={e => setEditAdData({...editAdData, available_amount: Number(e.target.value)})} className="w-24 bg-[#05070a] border border-white/10 rounded px-2 py-1 text-white text-[10px]" />
                             </div>
                           ) : (
                             <div className="flex flex-col gap-1 text-[10px]">
                               <span>Avail: <span className="text-white font-bold">{a.available_amount} {a.asset}</span></span>
                               <span className="text-neutral-500">Limits: {a.min_limit_fiat} - {a.max_limit_fiat} {a.fiat_currency}</span>
                             </div>
                           )}
                        </td>
                        <td className="p-4">
                          {editingAdId === a.id ? (
                            <div className="flex gap-2">
                              <button onClick={handleSaveAdEdit} className="px-3 py-1 bg-yellow-500 text-black font-bold rounded text-[10px]">Save</button>
                              <button onClick={() => setEditingAdId(null)} className="px-3 py-1 bg-white/10 text-white rounded text-[10px]">Cancel</button>
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              <button onClick={() => { setEditingAdId(a.id); setEditAdData({price_per_unit: a.price_per_unit, available_amount: a.available_amount}); }} className="px-3 py-1 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white rounded text-[10px]">Edit</button>
                              <button onClick={() => handleDeleteAd(a.id)} className="px-3 py-1 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 border border-rose-500/30 rounded text-[10px]">Delete</button>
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
const regexRfq = /\{activeTab === 'rfq' && \([\s\S]*?(?=\{activeTab === 'vaults' && \()/;
content = content.replace(regexRfq, newAdsTabContent + "\n        ");


// 5. Replace Escrows Content with dynamic Supabase escrows
const newEscrowsTabContent = `
        {activeTab === 'escrows' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-yellow-400" />
              <span>Smart Escrows & Active Trades</span>
            </h2>
            
            <div className="bg-[#090d15] border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#05070a] border-b border-white/[0.08] text-[10px] uppercase font-mono tracking-wider text-neutral-400">
                      <th className="p-4 font-semibold">Contract</th>
                      <th className="p-4 font-semibold">Values</th>
                      <th className="p-4 font-semibold">Status</th>
                      <th className="p-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-mono text-neutral-300">
                    {escrowsList.length === 0 ? (
                      <tr><td colSpan={4} className="p-8 text-center text-neutral-500">{loadingEscrows ? 'Loading...' : 'No active escrows'}</td></tr>
                    ) : escrowsList.map((e) => (
                      <tr key={e.id} className="border-b border-white/[0.04] hover:bg-white/[0.02]">
                        <td className="p-4">
                           <div className="font-bold text-white mb-1">{e.escrow_contract_id}</div>
                           <div className="text-[10px] text-neutral-500">{new Date(e.initiated_at).toLocaleString()}</div>
                        </td>
                        <td className="p-4">
                           <div className="text-white font-bold">{e.crypto_amount} {e.asset}</div>
                           <div className="text-[10px] text-neutral-500">{e.fiat_amount} {e.fiat_currency}</div>
                        </td>
                        <td className="p-4">
                          {editingEscrowId === e.id ? (
                            <select value={editEscrowData.status || ''} onChange={ev => setEditEscrowData({...editEscrowData, status: ev.target.value})} className="w-full bg-[#05070a] border border-white/10 rounded px-2 py-1 text-white appearance-none">
                               <option value="LOCKED">LOCKED</option>
                               <option value="FIAT_SENT">FIAT_SENT</option>
                               <option value="COMPLETED">COMPLETED</option>
                               <option value="DISPUTED">DISPUTED</option>
                            </select>
                          ) : (
                            <span className={\`px-2 py-1 rounded text-[10px] font-bold \${e.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400' : e.status === 'DISPUTED' ? 'bg-rose-500/10 text-rose-400' : 'bg-yellow-500/10 text-yellow-400'}\`}>
                              {e.status}
                            </span>
                          )}
                        </td>
                        <td className="p-4">
                          {editingEscrowId === e.id ? (
                            <div className="flex gap-2">
                              <button onClick={handleSaveEscrowEdit} className="px-3 py-1 bg-yellow-500 text-black font-bold rounded text-[10px]">Save</button>
                              <button onClick={() => setEditingEscrowId(null)} className="px-3 py-1 bg-white/10 text-white rounded text-[10px]">Cancel</button>
                            </div>
                          ) : (
                            <button onClick={() => { setEditingEscrowId(e.id); setEditEscrowData({status: e.status}); }} className="px-3 py-1 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white rounded text-[10px]">Force Edit Status</button>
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

const regexEscrows = /\{activeTab === 'escrows' && \([\s\S]*?(?=\{activeTab === 'withdrawals' && \()/;
content = content.replace(regexEscrows, newEscrowsTabContent + "\n        ");

fs.writeFileSync('src/components/AdminDashboard.tsx', content);
