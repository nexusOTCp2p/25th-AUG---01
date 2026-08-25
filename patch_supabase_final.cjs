const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const newMethods = `
  async getUser(userId: string): Promise<any> {
    if (!isSupabaseConfigured) return null;
    try {
      const { data, error } = await supabase.from('users').select('*').eq('id', userId).single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.error('Failed to get user:', err);
      return null;
    }
  },

  async toggleAdStatus(adId: string, isOnline: boolean, userId: string): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      // Get the ad
      const { data: ad } = await supabase.from('market_offers').select('*').eq('id', adId).single();
      if (!ad) return false;

      // Update Ad status
      const { error } = await supabase.from('market_offers').update({ is_online: isOnline }).eq('id', adId);
      if (error) throw error;

      // If it's a SELL ad, we need to manage balance
      if (ad.trade_type === 'SELL') {
        const { data: user } = await supabase.from('users').select('usdt_balance').eq('id', userId).single();
        if (user) {
          const amount = Number(ad.available_amount);
          let newBalance = Number(user.usdt_balance || 0);
          
          if (isOnline) {
            // Turning ON: Deduct from main balance
            newBalance -= amount;
          } else {
            // Turning OFF: Add back to main balance
            newBalance += amount;
          }
          await supabase.from('users').update({ usdt_balance: newBalance }).eq('id', userId);
        }
      }
      return true;
    } catch (err) {
      console.error('Failed to toggle ad:', err);
      return false;
    }
  },

  async getUserTransactions(userId: string): Promise<any[]> {
    if (!isSupabaseConfigured) return [];
    try {
      // Fetch escrows and withdrawals to combine for transaction history
      const { data: escrows } = await supabase.from('escrows').select('*').or(\`buyer_id.eq.\${userId},seller_id.eq.\${userId}\`);
      const { data: withdrawals } = await supabase.from('withdrawals').select('*').eq('user_id', userId);
      
      const transactions = [];
      if (escrows) {
        escrows.forEach((e: any) => {
          transactions.push({
            id: e.id,
            type: e.buyer_id === userId ? (e.trade_type === 'SELL' ? 'Bought Crypto' : 'Sold Crypto') : (e.trade_type === 'SELL' ? 'Sold Crypto' : 'Bought Crypto'),
            amount: \`\${e.crypto_amount} \${e.asset}\`,
            fiat: \`\${e.fiat_amount} \${e.fiat_currency}\`,
            status: e.status,
            date: e.initiated_at,
            icon: 'trade'
          });
        });
      }
      if (withdrawals) {
        withdrawals.forEach((w: any) => {
          transactions.push({
            id: w.id,
            type: 'Withdrawal',
            amount: \`-\${w.amount} \${w.asset}\`,
            fiat: 'N/A',
            status: w.status,
            date: w.requested_at,
            icon: 'withdrawal'
          });
        });
      }
      
      return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } catch (err) {
      console.error('Failed to get transactions:', err);
      return [];
    }
  },

  async getUserNotifications(userId: string): Promise<any[]> {
    if (!isSupabaseConfigured) return [
      { id: '1', text: 'Welcome to OTCEX!', time: new Date().toISOString(), read: false }
    ];
    try {
      // Generate notifications based on recent escrows, KYC, etc.
      const notifications: any[] = [];
      const { data: escrows } = await supabase.from('escrows').select('*').or(\`buyer_id.eq.\${userId},seller_id.eq.\${userId}\`).order('initiated_at', { ascending: false }).limit(5);
      if (escrows) {
        escrows.forEach((e: any) => {
           if (e.status === 'COMPLETED') {
             notifications.push({ id: \`esc-\${e.id}\`, text: \`Trade \${e.escrow_contract_id} completed successfully.\`, time: e.initiated_at, read: false });
           } else if (e.status === 'FIAT_SENT') {
             notifications.push({ id: \`esc-\${e.id}\`, text: \`Counterparty marked fiat as sent for \${e.escrow_contract_id}.\`, time: e.initiated_at, read: false });
           }
        });
      }
      const { data: kyc } = await supabase.from('kyc_applications').select('*').eq('user_id', userId).order('submitted_at', { ascending: false }).limit(1);
      if (kyc && kyc[0]) {
        notifications.push({ id: \`kyc-\${kyc[0].id}\`, text: \`Your KYC Application is \${kyc[0].status}\`, time: kyc[0].submitted_at || new Date().toISOString(), read: false });
      }
      return notifications.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
    } catch (err) {
       console.error('Failed to get notifications:', err);
       return [];
    }
  },
`;

content = content.replace('export const DatabaseService = {', 'export const DatabaseService = {\n' + newMethods);

// Also update createMarketOffer to deduct balance if it's SELL
const createMarketOfferOld = `  async createMarketOffer(offer: MarketOffer): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const dbOffer = mapOfferToDB(offer);
      const { error } = await supabase.from('market_offers').insert([dbOffer]);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to create offer in Supabase:', err);
      return false;
    }
  },`;
  
const createMarketOfferNew = `  async createMarketOffer(offer: MarketOffer, userId: string): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const dbOffer = mapOfferToDB(offer);
      dbOffer.user_id = userId;
      const { error } = await supabase.from('market_offers').insert([dbOffer]);
      if (error) throw error;
      
      if (offer.tradeType === 'SELL') {
        const { data: user } = await supabase.from('users').select('usdt_balance').eq('id', userId).single();
        if (user) {
          const newBal = Number(user.usdt_balance || 0) - Number(offer.availableAmount);
          await supabase.from('users').update({ usdt_balance: newBal }).eq('id', userId);
        }
      }
      return true;
    } catch (err) {
      console.error('Failed to create offer in Supabase:', err);
      return false;
    }
  },`;
content = content.replace(createMarketOfferOld, createMarketOfferNew);

fs.writeFileSync('src/lib/supabase.ts', content);
