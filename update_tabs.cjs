const fs = require('fs');
let content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

// Add to settings page
const oldSettingsContent = `                <div className="p-5 sm:p-6 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl space-y-5">
                  <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-emerald-400" />
                    <span>Trading Preferences</span>
                  </h3>`;

const newSettingsContent = `                {/* Payment Methods Manager */}
                <div className="p-5 sm:p-6 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl space-y-5">
                  <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-emerald-400" />
                    <span>Saved Payment Methods</span>
                  </h3>
                  
                  <div className="space-y-3 font-mono text-xs">
                    {savedPaymentMethods.map(pm => (
                      <div key={pm.id} className="flex flex-col gap-2 p-3.5 rounded-xl bg-[#05070a] border border-white/[0.06]">
                        <div className="flex justify-between items-start">
                          <div className="text-white font-bold">{pm.type}</div>
                          <button 
                            className="text-[10px] text-rose-400 hover:underline"
                            onClick={() => setSavedPaymentMethods(prev => prev.filter(p => p.id !== pm.id))}
                          >Remove</button>
                        </div>
                        <div className="text-[10px] text-neutral-400">Name on Account: <span className="text-white">{pm.accountName}</span></div>
                        <div className="text-[10px] text-neutral-400">Details: <span className="text-white">{pm.details}</span></div>
                      </div>
                    ))}
                    
                    <button 
                      className="w-full mt-2 py-3 rounded-xl border border-dashed border-white/20 text-neutral-300 hover:text-white hover:border-white/40 transition-all flex items-center justify-center gap-2"
                      onClick={() => {
                        const newType = prompt('Enter Payment Method Type (e.g. UPI, IMPS, RTGS):');
                        if (!newType) return;
                        const newDetails = prompt('Enter Account Details (e.g. UPI ID or Account Number):');
                        if (!newDetails) return;
                        
                        alert('Name on the account MUST match your KYC verified name: ' + user.displayName);
                        
                        setSavedPaymentMethods(prev => [...prev, {
                          id: Date.now().toString(),
                          type: newType as any,
                          accountName: user.displayName,
                          details: newDetails
                        }]);
                      }}
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Add New Payment Method</span>
                    </button>
                    <p className="text-[10px] text-yellow-500/80 mt-2 italic text-center">
                      * Added payment methods must be in your verified name ({user.displayName}).
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl space-y-5">
                  <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-emerald-400" />
                    <span>Trading Preferences</span>
                  </h3>`;

content = content.replace(oldSettingsContent, newSettingsContent);

// Add Chats Tab
const chatsTab = `
        {/* ========================================================================= */}
        {/* TAB 7: CHATS */}
        {/* ========================================================================= */}
        {activeTab === 'chats' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[70vh]">
            <div className="lg:col-span-1 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl flex flex-col overflow-hidden">
              <div className="p-4 border-b border-white/10">
                <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                  <span>P2P Chat History</span>
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto">
                {chats.length === 0 ? (
                  <div className="p-6 text-center text-xs text-neutral-400 font-mono">No active chats</div>
                ) : (
                  chats.map(chat => (
                    <button
                      key={chat.id}
                      onClick={() => setActiveChatId(chat.id)}
                      className={\`w-full p-4 text-left border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors \${activeChatId === chat.id ? 'bg-white/[0.04]' : ''}\`}
                    >
                      <div className="flex justify-between items-center mb-1 font-mono">
                        <span className="font-bold text-sm text-white">{chat.merchantName}</span>
                        <span className="text-[10px] text-neutral-400">{new Date(chat.lastMessageTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <div className="text-xs text-neutral-400 truncate">{chat.lastMessage}</div>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-2 rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl flex flex-col overflow-hidden relative">
              {activeChatId ? (
                <>
                  <div className="p-4 border-b border-white/10 flex items-center justify-between">
                    <span className="font-bold text-white font-mono">{chats.find(c => c.id === activeChatId)?.merchantName}</span>
                    <span className="text-xs text-emerald-400 font-mono px-2 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">Active Session</span>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs">
                    {chats.find(c => c.id === activeChatId)?.messages.map(msg => (
                      <div key={msg.id} className={\`flex \${msg.senderId === user.id ? 'justify-end' : 'justify-start'}\`}>
                        <div className={\`max-w-[80%] rounded-2xl p-3 \${msg.senderId === user.id ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-50' : 'bg-[#05070a] border border-white/10 text-neutral-200'}\`}>
                          <div className="text-[10px] opacity-50 mb-1 flex justify-between">
                            <span>{msg.senderName}</span>
                            <span className="ml-2">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div>{msg.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-white/10">
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        const input = e.currentTarget.elements.namedItem('msg') as HTMLInputElement;
                        if (!input.value.trim()) return;
                        
                        const newMsg = {
                          id: Date.now().toString(),
                          senderId: user.id,
                          senderName: user.displayName,
                          text: input.value,
                          timestamp: new Date().toISOString()
                        };

                        setChats(prev => prev.map(c => {
                          if (c.id === activeChatId) {
                            return {
                              ...c,
                              lastMessage: newMsg.text,
                              lastMessageTimestamp: newMsg.timestamp,
                              messages: [...c.messages, newMsg]
                            };
                          }
                          return c;
                        }));
                        input.value = '';
                      }}
                      className="flex gap-2"
                    >
                      <input 
                        name="msg"
                        type="text" 
                        placeholder="Type a message..." 
                        className="flex-1 bg-[#05070a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
                      />
                      <button type="submit" className="px-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-black rounded-xl transition-colors">
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-neutral-400 font-mono text-xs">
                  Select a chat to start messaging
                </div>
              )}
            </div>
          </div>
        )}
`;

content = content.replace('      </main>', chatsTab + '\n      </main>');
fs.writeFileSync('src/components/MerchantApp.tsx', content);
