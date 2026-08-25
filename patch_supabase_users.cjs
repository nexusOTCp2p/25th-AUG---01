const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const userMethods = `
  async getAdminUsers(): Promise<any[]> {
    if (!isSupabaseConfigured) return [];
    try {
      const { data, error } = await supabase.from('users').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Failed to get users:', err);
      return [];
    }
  },

  async updateAdminUser(userId: string, data: any): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('users').update(data).eq('id', userId);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to update user:', err);
      return false;
    }
  },

  async deleteAdminUser(userId: string): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('users').delete().eq('id', userId);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to delete user:', err);
      return false;
    }
  },
`;

content = content.replace('export const DatabaseService = {', 'export const DatabaseService = {\n' + userMethods);
fs.writeFileSync('src/lib/supabase.ts', content);
