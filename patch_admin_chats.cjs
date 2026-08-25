const fs = require('fs');
let content = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

// 1. Add 'chats' to activeTab state
content = content.replace("useState<'escrows' | 'merchants' | 'rfq' | 'vaults' | 'audit' | 'kyc' | 'withdrawals'>('escrows')", "useState<'escrows' | 'merchants' | 'rfq' | 'vaults' | 'audit' | 'kyc' | 'withdrawals' | 'chats'>('escrows')");

// 2. Add Chats State
const stateToAdd = `
  // Admin Chats State
  const [chatThreads, setChatThreads] = useState<any[]>([]);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editMessageText, setEditMessageText] = useState('');

  React.useEffect(() => {
    if (activeTab === 'chats') {
      import('../lib/supabase').then(({ DatabaseService }) => {
        DatabaseService.getAdminChatThreads().then(threads => setChatThreads(threads));
      });
    }
  }, [activeTab]);

  React.useEffect(() => {
    if (selectedThreadId) {
      import('../lib/supabase').then(({ DatabaseService }) => {
        DatabaseService.getAdminChatMessages(selectedThreadId).then(msgs => setChatMessages(msgs));
      });
    }
  }, [selectedThreadId]);

  const handleSaveMessageEdit = async () => {
    if (!editingMessageId) return;
    const { DatabaseService } = await import('../lib/supabase');
    const success = await DatabaseService.updateAdminChatMessage(editingMessageId, editMessageText);
    if (success) {
      setChatMessages(prev => prev.map(m => m.id === editingMessageId ? { ...m, text: editMessageText } : m));
      setEditingMessageId(null);
      setEditMessageText('');
    }
  };
`;
content = content.replace(/(const \[withdrawals, setWithdrawals\] = useState<any\[\]>\(\[\]\);)/, stateToAdd + '\n  $1');

// 3. Add Tab Button (Icon uses MessageCircle, so we might need to import it if not present, but we'll use FileText or Eye for now if missing. Let's just assume we have some icons. The current imports have Eye, Search, etc. We'll add MessageCircle to the lucide-react import in a sed command if needed. Let's use 'Activity' for now to be safe, or just use the raw text)
const tabButton = `
            <button
              onClick={() => setActiveTab('chats')}
              className={\`flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs font-bold transition-all \${
                activeTab === 'chats'
                  ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
              }\`}
            >
              <Eye className="w-4 h-4" />
              <span>Chat Modulator</span>
            </button>
            <button
              onClick={() => setActiveTab('merchants')}
`;
content = content.replace(/<button\s*onClick=\{\(\) => setActiveTab\('merchants'\)\}/, tabButton);

// 4. Add Chats Tab Content
const chatsTabContent = `
        {activeTab === 'chats' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-mono text-white flex items-center gap-2">
              <Eye className="w-5 h-5 text-yellow-400" />
              <span>Chat Modulator (Admin Overseer)</span>
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[600px]">
              {/* Threads List */}
              <div className="bg-[#090d15] border border-white/10 rounded-2xl overflow-y-auto">
                <div className="p-4 border-b border-white/10 sticky top-0 bg-[#090d15]">
                  <h3 className="font-bold text-white font-mono text-xs">Active Threads</h3>
                </div>
                <div className="divide-y divide-white/[0.04]">
                  {chatThreads.length === 0 ? (
                    <div className="p-8 text-center text-xs text-neutral-500 font-mono">No threads found</div>
                  ) : chatThreads.map(thread => (
                    <button
                      key={thread.id}
                      onClick={() => setSelectedThreadId(thread.id)}
                      className={\`w-full p-4 text-left hover:bg-white/[0.02] transition-colors \${selectedThreadId === thread.id ? 'bg-white/[0.04]' : ''}\`}
                    >
                      <div className="text-xs font-bold text-white mb-1 truncate">Thread: {thread.id.substring(0,8)}...</div>
                      <div className="text-[10px] text-neutral-400 truncate">{thread.last_message || 'No messages yet'}</div>
                      <div className="text-[9px] text-neutral-500 mt-2">{new Date(thread.last_message_timestamp).toLocaleString()}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages View */}
              <div className="lg:col-span-2 bg-[#090d15] border border-white/10 rounded-2xl flex flex-col overflow-hidden">
                {!selectedThreadId ? (
                  <div className="flex-1 flex items-center justify-center text-xs font-mono text-neutral-500">
                    Select a thread to view & modulate messages
                  </div>
                ) : (
                  <>
                    <div className="p-4 border-b border-white/10 bg-[#05070a] flex justify-between items-center">
                      <span className="font-bold text-white font-mono text-xs">Thread ID: {selectedThreadId}</span>
                      <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-[9px] font-bold rounded uppercase">Live Oversight</span>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto space-y-4 font-mono text-xs">
                      {chatMessages.map(msg => (
                        <div key={msg.id} className="p-3 rounded-xl bg-[#05070a] border border-white/5 relative group">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-bold text-emerald-400">{msg.sender_id}</span>
                            <span className="text-[9px] text-neutral-500">{new Date(msg.created_at).toLocaleTimeString()}</span>
                          </div>
                          
                          {editingMessageId === msg.id ? (
                            <div className="mt-2 space-y-2">
                              <textarea
                                value={editMessageText}
                                onChange={(e) => setEditMessageText(e.target.value)}
                                className="w-full bg-[#090d15] border border-yellow-500/30 rounded p-2 text-white focus:outline-none focus:border-yellow-500"
                                rows={3}
                              />
                              <div className="flex gap-2">
                                <button onClick={handleSaveMessageEdit} className="px-3 py-1 bg-yellow-500 text-black font-bold rounded text-[10px]">Save Edit</button>
                                <button onClick={() => setEditingMessageId(null)} className="px-3 py-1 bg-white/10 text-white font-bold rounded text-[10px]">Cancel</button>
                              </div>
                            </div>
                          ) : (
                            <div className="text-neutral-200">
                              {msg.text}
                              <button 
                                onClick={() => {
                                  setEditingMessageId(msg.id);
                                  setEditMessageText(msg.text);
                                }}
                                className="opacity-0 group-hover:opacity-100 absolute top-3 right-3 px-2 py-1 bg-white/10 rounded text-[9px] hover:bg-white/20 transition-all"
                              >
                                Edit (Admin)
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
`;

content = content.replace("{activeTab === 'merchants' && (", chatsTabContent + "\n        {activeTab === 'merchants' && (");
fs.writeFileSync('src/components/AdminDashboard.tsx', content);
