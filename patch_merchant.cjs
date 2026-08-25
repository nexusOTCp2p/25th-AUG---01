const fs = require('fs');
let content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

// We need to add liveUser state and refresh logic
const stateInsertionPoint = "const { theme, font } = useTheme();";
const stateCode = `
  const { theme, font } = useTheme();
  
  // Real-time Supabase State
  const [liveUser, setLiveUser] = useState(user);
  const [userTransactions, setUserTransactions] = useState(INITIAL_DASHBOARD_TRANSACTIONS);
  const [userNotifications, setUserNotifications] = useState([
    { id: '1', text: 'Welcome to OTCEX!', time: new Date().toISOString(), read: false }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  
  const refreshUserData = async () => {
    if (isSupabaseConfigured) {
      // Create user if they don't exist? Since we don't have sign-up logic connected fully, 
      // let's just assume we read or fallback to mock
      const dbUser = await DatabaseService.getUser(user.id);
      if (dbUser) {
        setLiveUser({
          ...liveUser,
          balances: {
            ...liveUser.balances,
            USDT: dbUser.usdt_balance || 0,
            INR: (dbUser.usdt_balance || 0) * 91.4,
            inEscrowUsdt: dbUser.in_escrow_usdt || 0 // Assuming we have this, or just mock it for now
          }
        });
      } else {
        // Auto-seed user if not exists for demo purposes
        try {
          await supabase.from('users').insert([{
             id: user.id,
             email: user.email,
             role: user.role,
             display_name: user.displayName,
             usdt_balance: user.balances.USDT
          }]);
        } catch(e) {}
      }
      
      const txs = await DatabaseService.getUserTransactions(user.id);
      if (txs.length > 0) setUserTransactions(txs);
      
      const notifs = await DatabaseService.getUserNotifications(user.id);
      if (notifs.length > 0) setUserNotifications(notifs);
    }
  };

  useEffect(() => {
    refreshUserData();
    const interval = setInterval(refreshUserData, 5000);
    return () => clearInterval(interval);
  }, [user.id]);
`;
content = content.replace(stateInsertionPoint, stateCode);

// Replace user.balances with liveUser.balances
content = content.replace(/user\.balances/g, 'liveUser.balances');
content = content.replace(/user\.displayName/g, 'liveUser.displayName');
content = content.replace(/user\.tier/g, 'liveUser.tier');

// Import supabase stuff if not present
if (!content.includes('isSupabaseConfigured')) {
  content = content.replace("import { AssetSymbol, ", "import { DatabaseService, isSupabaseConfigured, supabase } from '../lib/supabase';\nimport { AssetSymbol, ");
}

// Add a toggle ad logic for the active ads
// Where are active ads displayed? In dashboard or marketplace?
// Usually, we want a "Toggle Status" button.
// I will let you inject this in next steps.

fs.writeFileSync('src/components/MerchantApp.tsx', content);
