import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

header_logo_pattern = re.compile(r'\{/\* Logo & Portal Identity \*/\}\s*<div className="flex items-center gap-3">')
header_logo_replacement = """{/* Logo & Portal Identity */}
          <div className="flex items-center gap-3">
            {activeTab !== 'dashboard' && (
              <button 
                onClick={() => setActiveTab('dashboard')}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white transition-all mr-1"
                title="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}"""

content = header_logo_pattern.sub(header_logo_replacement, content, count=1)

right_action_pattern = re.compile(r'\{/\* Right Action Controls \*/\}.*?</header>', re.DOTALL)
right_action_replacement = """{/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            
            {/* Post Ad Button */}
            <button
              onClick={() => setActiveTab('create_offer')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono text-xs font-semibold transition-colors shadow-sm"
              title="Post Ad"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Post Ad</span>
            </button>

            {/* Profile / Stats Button */}
            <button
              className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-xl bg-[#090d15] border border-white/10 hover:border-white/20 transition-all shadow-inner"
              title="Merchant Profile"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="hidden md:flex flex-col items-start min-w-0">
                <span className="text-[9px] uppercase tracking-wider font-mono text-neutral-500 leading-none mb-1">30d Stats</span>
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-xs font-bold text-white">1,248</span>
                  <span className="text-[10px] text-emerald-400 font-semibold">99.8%</span>
                </div>
              </div>
            </button>

          </div>
        </div>
      </header>"""

content = right_action_pattern.sub(right_action_replacement, content, count=1)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)
print("Header updated.")
