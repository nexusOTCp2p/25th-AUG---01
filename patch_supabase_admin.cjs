const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const adminMethods = `
  async getKycApplications(): Promise<any[]> {
    if (!isSupabaseConfigured) return [];
    try {
      const { data, error } = await supabase
        .from('kyc_applications')
        .select('*')
        .order('submitted_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Failed to get KYC apps:', err);
      return [];
    }
  },

  async updateKycStatus(id: string, status: string, userId: string, level: number): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('kyc_applications').update({ status, reviewed_at: new Date().toISOString() }).eq('id', id);
      if (error) throw error;
      
      // If approved, update user's tier
      if (status === 'APPROVED') {
        const newTier = level === 1 ? 'Basic Verified' : 'Level 2 Merchant';
        await supabase.from('users').update({ tier: newTier }).eq('id', userId);
      }
      return true;
    } catch (err) {
      console.error('Failed to update KYC status:', err);
      return false;
    }
  },
`;

content = content.replace('export const DatabaseService = {', 'export const DatabaseService = {\n' + adminMethods);
fs.writeFileSync('src/lib/supabase.ts', content);
