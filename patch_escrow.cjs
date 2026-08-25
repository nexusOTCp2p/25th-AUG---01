const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const updatedUpdateEscrowStatus = `
  async updateEscrowStatus(id: string, status: string): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('escrows').update({ status }).eq('id', id);
      if (error) throw error;
      
      // If completed, update balances logic
      if (status === 'COMPLETED') {
        const { data: escrow } = await supabase.from('escrows').select('*').eq('id', id).single();
        if (escrow) {
          // Add USDT to buyer
          const { data: buyer } = await supabase.from('users').select('usdt_balance').eq('id', escrow.buyer_id).single();
          if (buyer) {
             await supabase.from('users').update({ usdt_balance: Number(buyer.usdt_balance || 0) + Number(escrow.crypto_amount) }).eq('id', escrow.buyer_id);
          }
          // Remove USDT from seller
          const { data: seller } = await supabase.from('users').select('usdt_balance').eq('id', escrow.seller_id).single();
          if (seller) {
             await supabase.from('users').update({ usdt_balance: Number(seller.usdt_balance || 0) - Number(escrow.crypto_amount) }).eq('id', escrow.seller_id);
          }
        }
      }
      return true;
    } catch (err) {
      console.error('Failed to update escrow:', err);
      return false;
    }
  },
`;

content = content.replace(/async updateEscrowStatus[\s\S]*?\} catch \(err\) \{[\s\S]*?return false;\n    \}\n  \},/, updatedUpdateEscrowStatus);
fs.writeFileSync('src/lib/supabase.ts', content);
