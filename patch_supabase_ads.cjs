const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const additionalMethods = `
  async getAdminMarketOffers(): Promise<any[]> {
    if (!isSupabaseConfigured) return [];
    try {
      const { data, error } = await supabase.from('market_offers').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Failed to get market offers:', err);
      return [];
    }
  },

  async updateAdminMarketOffer(id: string, data: any): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('market_offers').update(data).eq('id', id);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to update market offer:', err);
      return false;
    }
  },

  async deleteAdminMarketOffer(id: string): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('market_offers').delete().eq('id', id);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to delete market offer:', err);
      return false;
    }
  },

  async getAdminEscrows(): Promise<any[]> {
    if (!isSupabaseConfigured) return [];
    try {
      const { data, error } = await supabase.from('escrows').select('*').order('initiated_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Failed to get admin escrows:', err);
      return [];
    }
  },

  async updateAdminEscrow(id: string, data: any): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('escrows').update(data).eq('id', id);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to update admin escrow:', err);
      return false;
    }
  },
`;

content = content.replace('export const DatabaseService = {', 'export const DatabaseService = {\n' + additionalMethods);
fs.writeFileSync('src/lib/supabase.ts', content);
