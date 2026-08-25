import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

# Add bottom nav
bottom_nav = """      </main>

      {/* Bottom Navigation for P2P Marketplace */}
      {activeTab !== 'dashboard' && (
        <div className="fixed bottom-0 w-full bg-[#06080d]/95 backdrop-blur-xl border-t border-white/[0.08] px-4 py-2 sm:py-3 z-40 flex items-center justify-around sm:justify-center sm:gap-16 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all min-w-[64px] ${
              activeTab === 'marketplace' ? 'text-emerald-400' : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.02]'
            }`}
          >
            <Layers className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wide">P2P</span>
          </button>
          
          <button
            onClick={() => setActiveTab('escrows')}
            className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all min-w-[64px] ${
              activeTab === 'escrows' ? 'text-emerald-400' : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.02]'
            }`}
          >
            <Lock className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wide">Orders</span>
          </button>

          <button
            onClick={() => setActiveTab('chats')}
            className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all min-w-[64px] ${
              activeTab === 'chats' ? 'text-emerald-400' : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.02]'
            }`}
          >
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wide">Chats</span>
          </button>
        </div>
      )}"""

content = content.replace('      </main>', bottom_nav)

# Add pb-24 conditionally to main
main_tag = '<main className="flex-1 max-w-7xl w-full mx-auto px-[14px] py-[17px] space-y-5">'
main_replacement = '<main className={`flex-1 max-w-7xl w-full mx-auto px-[14px] py-[17px] space-y-5 ${activeTab !== \'dashboard\' ? \'pb-24\' : \'\'}`}>'
content = content.replace(main_tag, main_replacement)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)

print("Bottom nav added.")
