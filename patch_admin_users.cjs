const fs = require('fs');
let content = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

// 1. Add User Management State
const stateToAdd = `
  // Admin User Management State
  const [usersList, setUsersList] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editUserData, setEditUserData] = useState<any>({});

  React.useEffect(() => {
    if (activeTab === 'merchants') { // Repurposing 'merchants' tab to 'Users' tab
      setLoadingUsers(true);
      import('../lib/supabase').then(({ DatabaseService }) => {
        DatabaseService.getAdminUsers().then(users => {
          setUsersList(users);
          setLoadingUsers(false);
        });
      });
    }
  }, [activeTab]);

  const handleSaveUserEdit = async () => {
    if (!editingUserId) return;
    const { DatabaseService } = await import('../lib/supabase');
    const success = await DatabaseService.updateAdminUser(editingUserId, editUserData);
    if (success) {
      setUsersList(prev => prev.map(u => u.id === editingUserId ? { ...u, ...editUserData } : u));
      setEditingUserId(null);
      setEditUserData({});
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user? This cascades to all their ads, chats, and escrows.')) return;
    const { DatabaseService } = await import('../lib/supabase');
    const success = await DatabaseService.deleteAdminUser(id);
    if (success) {
      setUsersList(prev => prev.filter(u => u.id !== id));
    }
  };
`;
content = content.replace(/(const \[chatThreads, setChatThreads\] = useState<any\[\]>\(\[\]\);)/, stateToAdd + '\n  $1');

// 2. Replace 'Merchants / Institutions' button text with 'Users & Merchants'
content = content.replace(/<span>Merchants \/ Institutions<\/span>/, '<span>Users & Merchants</span>');

// 3. Replace the entire Merchants Tab Content with the new User Management Table
const newUsersTabContent = `
        {activeTab === 'merchants' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-yellow-400" />
              <span>User & Merchant Directory</span>
            </h2>
            
            <div className="bg-[#090d15] border border-white/10 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#05070a] border-b border-white/[0.08] text-[10px] uppercase font-mono tracking-wider text-neutral-400">
                      <th className="p-4 font-semibold">User Info</th>
                      <th className="p-4 font-semibold">Role & Tier</th>
                      <th className="p-4 font-semibold">Balances</th>
                      <th className="p-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-mono text-neutral-300">
                    {usersList.length === 0 ? (
                      <tr><td colSpan={4} className="p-8 text-center text-neutral-500">{loadingUsers ? 'Loading...' : 'No users found'}</td></tr>
                    ) : usersList.map((u) => (
                      <tr key={u.id} className="border-b border-white/[0.04] hover:bg-white/[0.02]">
                        <td className="p-4">
                          {editingUserId === u.id ? (
                             <input type="text" value={editUserData.display_name || ''} onChange={e => setEditUserData({...editUserData, display_name: e.target.value})} className="w-full bg-[#05070a] border border-white/10 rounded px-2 py-1 text-white" />
                          ) : (
                             <>
                               <div className="font-bold text-white">{u.display_name}</div>
                               <div className="text-[10px] text-neutral-500">{u.email}</div>
                             </>
                          )}
                        </td>
                        <td className="p-4">
                          {editingUserId === u.id ? (
                            <select value={editUserData.tier || ''} onChange={e => setEditUserData({...editUserData, tier: e.target.value})} className="w-full bg-[#05070a] border border-white/10 rounded px-2 py-1 text-white appearance-none">
                               <option value="New User">New User</option>
                               <option value="Basic Verified">Basic Verified</option>
                               <option value="Level 2 Merchant">Level 2 Merchant</option>
                            </select>
                          ) : (
                            <span className="px-2 py-1 bg-white/5 rounded text-[10px]">{u.tier || 'New User'}</span>
                          )}
                        </td>
                        <td className="p-4">
                          {editingUserId === u.id ? (
                            <div className="flex flex-col gap-1">
                               <input type="number" placeholder="USDT" value={editUserData.usdt_balance || ''} onChange={e => setEditUserData({...editUserData, usdt_balance: Number(e.target.value)})} className="w-full bg-[#05070a] border border-white/10 rounded px-2 py-1 text-white text-[10px]" />
                               <input type="number" placeholder="INR" value={editUserData.inr_balance || ''} onChange={e => setEditUserData({...editUserData, inr_balance: Number(e.target.value)})} className="w-full bg-[#05070a] border border-white/10 rounded px-2 py-1 text-white text-[10px]" />
                            </div>
                          ) : (
                            <div className="flex flex-col gap-1">
                               <span className="text-emerald-400 font-bold">{u.usdt_balance || 0} USDT</span>
                               <span className="text-blue-400">{u.inr_balance || 0} INR</span>
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          {editingUserId === u.id ? (
                            <div className="flex gap-2">
                              <button onClick={handleSaveUserEdit} className="px-3 py-1 bg-yellow-500 text-black font-bold rounded text-[10px]">Save</button>
                              <button onClick={() => setEditingUserId(null)} className="px-3 py-1 bg-white/10 text-white rounded text-[10px]">Cancel</button>
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              <button onClick={() => { setEditingUserId(u.id); setEditUserData({display_name: u.display_name, tier: u.tier, usdt_balance: u.usdt_balance, inr_balance: u.inr_balance}); }} className="px-3 py-1 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white rounded text-[10px]">Edit</button>
                              <button onClick={() => handleDeleteUser(u.id)} className="px-3 py-1 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 border border-rose-500/30 rounded text-[10px]">Delete</button>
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

// Replace the old merchants tab UI block
const regex = /\{activeTab === 'merchants' && \([\s\S]*?(?=\{activeTab === 'rfq' && \()/;
content = content.replace(regex, newUsersTabContent + "\n        ");

fs.writeFileSync('src/components/AdminDashboard.tsx', content);
