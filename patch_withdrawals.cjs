const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const withdrawalMethods = `
  async submitWithdrawal(data: any): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('withdrawals').insert([data]);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to submit withdrawal:', err);
      return false;
    }
  },

  async getWithdrawals(): Promise<any[]> {
    if (!isSupabaseConfigured) return [];
    try {
      const { data, error } = await supabase.from('withdrawals').select('*').order('requested_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Failed to get withdrawals:', err);
      return [];
    }
  },

  async processWithdrawal(id: string, status: string, txHash?: string): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const payload: any = { status, processed_at: new Date().toISOString() };
      if (txHash) payload.tx_hash = txHash;
      
      const { error } = await supabase.from('withdrawals').update(payload).eq('id', id);
      if (error) throw error;
      
      // Update balance if approved
      if (status === 'COMPLETED') {
        const { data: w } = await supabase.from('withdrawals').select('*').eq('id', id).single();
        if (w) {
          const balanceCol = w.asset === 'USDT' ? 'usdt_balance' : 'inr_balance';
          const { data: user } = await supabase.from('users').select(balanceCol).eq('id', w.user_id).single();
          if (user) {
             const currentBal = Number(user[balanceCol] || 0);
             await supabase.from('users').update({ [balanceCol]: currentBal - Number(w.amount) }).eq('id', w.user_id);
          }
        }
      }
      return true;
    } catch (err) {
      console.error('Failed to process withdrawal:', err);
      return false;
    }
  },
`;

content = content.replace('export const DatabaseService = {', 'export const DatabaseService = {\n' + withdrawalMethods);
fs.writeFileSync('src/lib/supabase.ts', content);
