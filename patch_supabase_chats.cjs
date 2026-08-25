const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const chatMethods = `
  async getAdminChatThreads(): Promise<any[]> {
    if (!isSupabaseConfigured) return [];
    try {
      const { data, error } = await supabase.from('chat_threads').select('*').order('last_message_timestamp', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Failed to get chat threads:', err);
      return [];
    }
  },

  async getAdminChatMessages(threadId: string): Promise<any[]> {
    if (!isSupabaseConfigured) return [];
    try {
      const { data, error } = await supabase.from('chat_messages').select('*').eq('thread_id', threadId).order('created_at', { ascending: true });
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Failed to get chat messages:', err);
      return [];
    }
  },

  async updateAdminChatMessage(messageId: string, text: string): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('chat_messages').update({ text }).eq('id', messageId);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Failed to update chat message:', err);
      return false;
    }
  },
`;

content = content.replace('export const DatabaseService = {', 'export const DatabaseService = {\n' + chatMethods);
fs.writeFileSync('src/lib/supabase.ts', content);
