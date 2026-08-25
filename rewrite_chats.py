import sys

with open('src/components/MerchantApp.tsx', 'r') as f:
    lines = f.readlines()

# Find start and end indices
start_idx = -1
end_idx = -1

for i, line in enumerate(lines):
    if "{/* TAB 7: CHATS */}" in line:
        start_idx = i
    if "{/* Bottom Navigation for P2P Marketplace */}" in line:
        end_idx = i
        break

if start_idx == -1 or end_idx == -1:
    print("Could not find start or end index")
    sys.exit(1)

chat_ui_replacement = """        {/* TAB 7: CHATS */}
        {/* ========================================================================= */}
        {activeTab === 'chats' && (
          <div className="w-full flex-1">
            {!activeChatId ? (
              /* Chat List View */
              <div className="rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl flex flex-col min-h-[600px] lg:h-[70vh]">
                <div className="p-5 border-b border-white/10 bg-gradient-to-r from-[#0d121c] to-[#090d15] rounded-t-3xl">
                  <h3 className="text-xl font-bold font-mono text-white flex items-center gap-3">
                    <MessageCircle className="w-6 h-6 text-emerald-400" />
                    <span>P2P Conversations</span>
                  </h3>
                </div>
                <div className="flex-1 overflow-y-auto p-2">
                  {chats.length === 0 ? (
                    <div className="p-10 text-center text-sm text-neutral-400 font-mono">No active chats</div>
                  ) : (
                    chats.map(chat => (
                      <button
                        key={chat.id}
                        onClick={() => {
                          setActiveChatId(chat.id);
                          setChats(prev => prev.map(c => c.id === chat.id ? { ...c, unreadCount: 0 } : c));
                        }}
                        className={`w-full p-4 mb-2 rounded-2xl text-left border border-transparent hover:bg-white/[0.03] transition-all flex items-center gap-4 ${activeChatId === chat.id ? 'bg-white/[0.04] border-white/5' : ''}`}
                      >
                        {chat.avatarUrl ? (
                           <img src={chat.avatarUrl} alt={chat.merchantName} className="w-12 h-12 rounded-full object-cover border border-white/10 bg-white/5" />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                            <span className="text-emerald-400 font-bold font-mono text-lg">{chat.merchantName.charAt(0)}</span>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center mb-1 font-mono">
                            <span className="font-bold text-base text-white truncate pr-2">{chat.merchantName}</span>
                            <span className="text-xs text-neutral-500 shrink-0">{new Date(chat.lastMessageTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div className={`text-sm truncate pr-4 ${chat.unreadCount && chat.unreadCount > 0 ? 'text-white font-semibold' : 'text-neutral-400'}`}>{chat.lastMessage}</div>
                        </div>
                        {chat.unreadCount && chat.unreadCount > 0 ? (
                          <div className="w-6 h-6 rounded-full bg-rose-500 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(244,63,94,0.4)]">
                            <span className="text-[11px] font-bold text-white leading-none">{chat.unreadCount}</span>
                          </div>
                        ) : null}
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : (
              /* Chat Detail View */
              <div className="rounded-3xl bg-[#090d15] border border-white/10 shadow-2xl flex flex-col min-h-[600px] lg:h-[70vh]">
                {/* Chat Header */}
                <div className="p-4 sm:p-5 border-b border-white/10 bg-gradient-to-r from-[#0d121c] to-[#090d15] rounded-t-3xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setActiveChatId(null)}
                      className="p-2 -ml-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-3">
                      {chats.find(c => c.id === activeChatId)?.avatarUrl ? (
                         <img src={chats.find(c => c.id === activeChatId)?.avatarUrl} alt="Avatar" className="w-10 h-10 rounded-full object-cover border border-white/10 bg-white/5" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                          <span className="text-emerald-400 font-bold font-mono text-base">{chats.find(c => c.id === activeChatId)?.merchantName.charAt(0)}</span>
                        </div>
                      )}
                      <div>
                        <div className="font-bold text-white font-mono text-base">{chats.find(c => c.id === activeChatId)?.merchantName}</div>
                        <div className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_5px_rgba(52,211,153,0.8)] animate-pulse" />
                          Online
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 font-mono text-sm bg-black/20">
                  {chats.find(c => c.id === activeChatId)?.messages.map(msg => (
                    <div key={msg.id} className={`flex w-full ${msg.isSystem ? 'justify-center' : (msg.senderId === user.id ? 'justify-end' : 'justify-start')}`}>
                      {msg.isSystem ? (
                        <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-neutral-300 text-xs text-center flex items-center gap-2 max-w-[90%]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{msg.text}</span>
                          <span className="text-neutral-500 ml-1 text-[10px]">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      ) : (
                        <div className={`max-w-[85%] sm:max-w-[70%] p-4 shadow-md ${msg.senderId === user.id ? 'bg-[#059669] text-white rounded-[24px] rounded-br-[4px]' : 'bg-[#1e2330] text-white rounded-[24px] rounded-bl-[4px]'}`}>
                          <div className="text-[10px] opacity-70 mb-1.5 flex justify-between font-medium">
                            <span>{msg.senderId === user.id ? 'You' : msg.senderName}</span>
                            <span className="ml-3">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div className="leading-relaxed font-sans">{msg.text}</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Chat Input */}
                <div className="p-4 sm:p-5 border-t border-white/10 bg-[#090d15] rounded-b-3xl">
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
                    className="flex gap-3"
                  >
                    <input 
                      name="msg"
                      type="text" 
                      placeholder="Type your message..." 
                      className="flex-1 bg-black/30 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-white focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 font-sans transition-all placeholder-neutral-600"
                    />
                    <button type="submit" className="px-5 py-3.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl transition-all shadow-[0_0_15px_rgba(5,150,105,0.3)] active:scale-95 flex items-center justify-center">
                      <Send className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

"""

new_lines = lines[:start_idx] + [chat_ui_replacement] + lines[end_idx - 1:]

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.writelines(new_lines)

print("Rewrote chats block successfully.")
