const fs = require('fs');
let content = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

// Add state for active tab to allow 'kyc'
content = content.replace("useState<'escrows' | 'merchants' | 'rfq' | 'vaults' | 'audit'>('escrows')", "useState<'escrows' | 'merchants' | 'rfq' | 'vaults' | 'audit' | 'kyc'>('escrows')");

// Add KYC State
const stateToAdd = `
  const [kycApps, setKycApps] = useState<any[]>([]);
  const [loadingKyc, setLoadingKyc] = useState(false);

  React.useEffect(() => {
    if (activeTab === 'kyc') {
      setLoadingKyc(true);
      import('../lib/supabase').then(({ DatabaseService }) => {
        DatabaseService.getKycApplications().then(apps => {
          setKycApps(apps);
          setLoadingKyc(false);
        });
      });
    }
  }, [activeTab]);

  const handleApproveKyc = async (appId: string, userId: string, level: number) => {
    const { DatabaseService } = await import('../lib/supabase');
    const success = await DatabaseService.updateKycStatus(appId, 'APPROVED', userId, level);
    if (success) {
      setKycApps(prev => prev.map(a => a.id === appId ? { ...a, status: 'APPROVED' } : a));
    }
  };
  
  const handleRejectKyc = async (appId: string, userId: string, level: number) => {
    const { DatabaseService } = await import('../lib/supabase');
    const success = await DatabaseService.updateKycStatus(appId, 'REJECTED', userId, level);
    if (success) {
      setKycApps(prev => prev.map(a => a.id === appId ? { ...a, status: 'REJECTED' } : a));
    }
  };
`;
content = content.replace(/(const \[searchQuery, setSearchQuery\] = useState\(''\);)/, '$1\n' + stateToAdd);

// Add Tab Button
const tabButton = `
            <button
              onClick={() => setActiveTab('kyc')}
              className={\`flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs font-bold transition-all \${
                activeTab === 'kyc'
                  ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
              }\`}
            >
              <FileText className="w-4 h-4" />
              <span>KYC Apps</span>
            </button>
            <button
              onClick={() => setActiveTab('escrows')}
`;
content = content.replace(/<button\s*onClick=\{\(\) => setActiveTab\('escrows'\)\}/, tabButton);

// Add KYC Tab Content
const kycTabContent = `
        {activeTab === 'kyc' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-yellow-400" />
              <span>KYC Applications Queue</span>
            </h2>
            <div className="bg-[#090d15] border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#05070a] border-b border-white/[0.08] text-[10px] uppercase font-mono tracking-wider text-neutral-400">
                      <th className="p-4 font-semibold">User ID</th>
                      <th className="p-4 font-semibold">Level</th>
                      <th className="p-4 font-semibold">Name & Doc</th>
                      <th className="p-4 font-semibold">Expected Vol</th>
                      <th className="p-4 font-semibold">Status</th>
                      <th className="p-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-mono text-neutral-300">
                    {kycApps.length === 0 ? (
                      <tr><td colSpan={6} className="p-8 text-center text-neutral-500">{loadingKyc ? 'Loading...' : 'No applications found'}</td></tr>
                    ) : kycApps.map((app) => (
                      <tr key={app.id} className="border-b border-white/[0.04] hover:bg-white/[0.02]">
                        <td className="p-4">
                           <span className="font-bold text-white truncate max-w-[100px] block">{app.user_id}</span>
                           <span className="text-[10px] text-neutral-500">{new Date(app.submitted_at).toLocaleDateString()}</span>
                        </td>
                        <td className="p-4 text-white font-bold">{app.level === 1 ? 'Basic (L1)' : 'Merchant (L2)'}</td>
                        <td className="p-4">
                          <div className="text-white">{app.full_name}</div>
                          <div className="text-[10px] text-neutral-500">{app.document_type}: {app.document_number}</div>
                          {app.phone_number && <div className="text-[10px] text-neutral-500">Ph: {app.phone_number}</div>}
                        </td>
                        <td className="p-4 text-emerald-400">{app.trading_volume_expected || 'N/A'}</td>
                        <td className="p-4">
                          <span className={\`px-2 py-1 rounded-md text-[10px] font-bold \${app.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400' : app.status === 'REJECTED' ? 'bg-rose-500/10 text-rose-400' : 'bg-yellow-500/10 text-yellow-400'}\`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="p-4">
                          {app.status === 'PROCESSING' && (
                            <div className="flex gap-2">
                              <button onClick={() => handleApproveKyc(app.id, app.user_id, app.level)} className="px-3 py-1 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 rounded border border-emerald-500/30">Approve</button>
                              <button onClick={() => handleRejectKyc(app.id, app.user_id, app.level)} className="px-3 py-1 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 rounded border border-rose-500/30">Reject</button>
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

content = content.replace("{activeTab === 'escrows' && (", kycTabContent + "\n        {activeTab === 'escrows' && (");

fs.writeFileSync('src/components/AdminDashboard.tsx', content);
