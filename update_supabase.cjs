const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const kycMethods = `
  async submitKycApplication(data: any): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('kyc_applications').insert([data]);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to submit KYC:', err);
      return false;
    }
  },

  async getKycStatus(userId: string): Promise<any> {
    if (!isSupabaseConfigured) return { status: 'APPROVED', level: 3 };
    try {
      const { data, error } = await supabase
        .from('kyc_applications')
        .select('*')
        .eq('user_id', userId)
        .order('submitted_at', { ascending: false })
        .limit(1);
      
      if (error) throw error;
      return data?.[0] || null;
    } catch (err) {
      console.error('Failed to get KYC status:', err);
      return null;
    }
  },
`;

content = content.replace('export const DatabaseService = {', 'export const DatabaseService = {\n' + kycMethods);
fs.writeFileSync('src/lib/supabase.ts', content);
