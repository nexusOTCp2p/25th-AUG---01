const fs = require('fs');
let content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

// 1. Add handleInitiateChat
const handleInitiateChat = `
  const handleInitiateChat = (merchantId: string, merchantName: string) => {
    // Check if chat already exists
    let existingChat = chats.find(c => c.merchantId === merchantId);
    if (!existingChat) {
      existingChat = {
        id: 'chat-' + Date.now(),
        merchantId,
        merchantName,
        userId: user.id,
        lastMessage: 'Chat initiated',
        lastMessageTimestamp: new Date().toISOString(),
        messages: [{
          id: Date.now().toString(),
          senderId: 'system',
          senderName: 'System',
          text: 'Chat started with ' + merchantName,
          timestamp: new Date().toISOString(),
          isSystem: true
        }]
      };
      setChats(prev => [existingChat, ...prev]);
    }
    setActiveChatId(existingChat.id);
    setActiveTab('chats');
  };
`;
content = content.replace('const handleEscrowAction', handleInitiateChat + '\n  const handleEscrowAction');

// 2. Pass to MarketplaceSection
content = content.replace(
  '<MarketplaceSection \n                onSelectOffer={(offer) => {\n                  setSelectedOfferForTrade(offer);\n                  setIsTradeModalOpen(true);\n                }} \n              />',
  '<MarketplaceSection \n                onSelectOffer={(offer) => {\n                  setSelectedOfferForTrade(offer);\n                  setIsTradeModalOpen(true);\n                }} \n                onInitiateChat={handleInitiateChat}\n              />'
);

// 3. Add Chats tab to navigation
const navReplace = `          {/* TAB 6: SETTINGS */}
          <button
            id="tab-merchant-settings"
            onClick={() => setActiveTab('settings')}
            className={\`px-4 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all flex items-center gap-2 \${
              activeTab === 'settings'
                ? \`\${theme.btnPrimaryClass} shadow-md shadow-emerald-500/10\`
                : 'text-neutral-300 hover:text-white bg-white/[0.02]'
            }\`}
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>

          {/* TAB 7: CHATS */}
          <button
            id="tab-merchant-chats"
            onClick={() => setActiveTab('chats')}
            className={\`px-4 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all flex items-center gap-2 \${
              activeTab === 'chats'
                ? \`\${theme.btnPrimaryClass} shadow-md shadow-emerald-500/10\`
                : 'text-neutral-300 hover:text-white bg-white/[0.02]'
            }\`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chats</span>
            {chats.length > 0 && (
              <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{chats.length}</span>
            )}
          </button>`;

content = content.replace(/\{\/\* TAB 6: SETTINGS \*\/\}[^]+?<\/button>/m, navReplace);

fs.writeFileSync('src/components/MerchantApp.tsx', content);
