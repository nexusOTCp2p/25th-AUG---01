const fs = require('fs');
let content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

const oldHeaderRight = `          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            {activeTab === 'marketplace' && (`;
            
const newHeaderRight = `          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Notifications Panel Trigger */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-xl bg-[#090d15] hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-all shadow-inner relative"
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                </div>
                {userNotifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-pulse border border-[#040609]" />
                )}
              </button>
              
              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-[#0a0f1a] border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col font-mono">
                  <div className="p-3 border-b border-white/10 flex justify-between items-center bg-[#0d131f]">
                    <span className="text-sm font-bold text-white">Notifications</span>
                    <button 
                      className="text-xs text-neutral-400 hover:text-white"
                      onClick={() => {
                        setUserNotifications(userNotifications.map(n => ({...n, read: true})));
                      }}
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {userNotifications.length === 0 ? (
                       <div className="p-4 text-center text-xs text-neutral-500">No notifications</div>
                    ) : (
                      userNotifications.map((notif, i) => (
                        <div key={i} className={\`p-3 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors \${!notif.read ? 'bg-emerald-500/5' : ''}\`}>
                          <div className="text-xs text-neutral-200 mb-1">{notif.text}</div>
                          <div className="text-[10px] text-neutral-500">{new Date(notif.time).toLocaleString()}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {activeTab === 'marketplace' && (`

content = content.replace(oldHeaderRight, newHeaderRight);
fs.writeFileSync('src/components/MerchantApp.tsx', content);
