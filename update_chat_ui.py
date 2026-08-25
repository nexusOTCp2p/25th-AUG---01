import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

chat_pattern = re.compile(
    r'(\{/\* TAB 7: CHATS \*/\}.*?\{activeTab === \'chats\' && \(\s*)<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-\[600px\] lg:h-\[70vh\]">.*?</form>\s*</div>\s*</>\s*\)\s*:\s*\(\s*<div className="flex-1 flex items-center justify-center text-neutral-500 font-mono text-sm">\s*Select a chat to view messages\s*</div>\s*\)\s*\}\s*</div>\s*</div>\s*\)',
    re.DOTALL
)

new_chat_ui = """{/* TAB 7: CHATS */}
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
                        <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                          <span className="text-emerald-400 font-bold font-mono text-lg">{chat.merchantName.charAt(0)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center mb-1 font-mono">
                            <span className="font-bold text-base text-white truncate pr-2">{chat.merchantName}</span>
                            <span className="text-xs text-neutral-500 shrink-0">{new Date(chat.lastMessageTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div className="text-sm text-neutral-400 truncate pr-4">{chat.lastMessage}</div>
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
                      className="p-2 -ml-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <ArrowDownLeft className="w-5 h-5 rotate-45" />
                    </button>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                        <span className="text-emerald-400 font-bold font-mono text-base">{chats.find(c => c.id === activeChatId)?.merchantName.charAt(0)}</span>
                      </div>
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
                        <div className={`max-w-[85%] sm:max-w-[70%] rounded-2xl p-3 sm:p-4 shadow-md ${msg.senderId === user.id ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-50 rounded-tr-sm' : 'bg-[#0a0f18] border border-white/10 text-neutral-200 rounded-tl-sm'}`}>
                          <div className="text-[10px] opacity-60 mb-1.5 flex justify-between">
                            <span className="font-bold">{msg.senderId === user.id ? 'You' : msg.senderName}</span>
                            <span className="ml-3">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div className="leading-relaxed">{msg.text}</div>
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
                      className="flex-1 bg-black/30 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-white focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 font-mono transition-all placeholder-neutral-600"
                    />
                    <button type="submit" className="px-5 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] active:scale-95 flex items-center justify-center">
                      <Send className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )"""

content = chat_pattern.sub(new_chat_ui, content)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)

print("Chat UI updated.")
