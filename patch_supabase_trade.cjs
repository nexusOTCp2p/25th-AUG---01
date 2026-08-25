const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const tradeMethods = `
  async createEscrow(data: any): Promise<any> {
    if (!isSupabaseConfigured) return { id: 'mock-escrow-123' };
    try {
      const { data: result, error } = await supabase.from('escrows').insert([data]).select().single();
      if (error) throw error;
      return result;
    } catch (err) {
      console.error('Failed to create escrow:', err);
      return { id: 'mock-escrow-123' };
    }
  },

  async createChatThread(adId: string, merchantId: string, userId: string): Promise<any> {
    if (!isSupabaseConfigured) return { id: 'mock-thread-123' };
    try {
      const { data: result, error } = await supabase.from('chat_threads').insert([{
        ad_id: adId,
        merchant_id: merchantId,
        user_id: userId,
        last_message: 'Trade initiated'
      }]).select().single();
      if (error) throw error;
      return result;
    } catch (err) {
      console.error('Failed to create chat thread:', err);
      return { id: 'mock-thread-123' };
    }
  },

  async addChatMessage(threadId: string, senderId: string, text: string, isSystem = false): Promise<boolean> {
    if (!isSupabaseConfigured) return true;
    try {
      const { error } = await supabase.from('chat_messages').insert([{
        thread_id: threadId,
        sender_id: senderId,
        text,
        is_system: isSystem
      }]);
      if (error) throw error;
      
      // Update thread last message
      await supabase.from('chat_threads').update({ 
        last_message: text,
        last_message_timestamp: new Date().toISOString()
      }).eq('id', threadId);
      
      return true;
    } catch (err) {
      console.error('Failed to add chat message:', err);
      return false;
    }
  },
`;

content = content.replace('export const DatabaseService = {', 'export const DatabaseService = {\n' + tradeMethods);
fs.writeFileSync('src/lib/supabase.ts', content);
