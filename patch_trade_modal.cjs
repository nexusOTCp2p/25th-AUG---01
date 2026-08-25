const fs = require('fs');
let content = fs.readFileSync('src/components/TradeModal.tsx', 'utf8');

const importStatement = `import { DatabaseService } from '../lib/supabase';`;
content = content.replace(/(import \{ useTheme \} from '\.\.\/context\/ThemeContext';)/, '$1\n' + importStatement);

const newLogic = `
  const [escrowId, setEscrowId] = useState<string>('');
  const [threadId, setThreadId] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleInitiateTrade = async () => {
    setLoading(true);
    // Mock current user
    const currentUserId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'; // Demo User
    
    // Create Escrow in DB
    const escrow = await DatabaseService.createEscrow({
      offer_id: offer.id,
      buyer_id: offer.tradeType === 'SELL' ? currentUserId : offer.userId,
      seller_id: offer.tradeType === 'BUY' ? currentUserId : offer.userId,
      trade_type: offer.tradeType,
      asset: offer.asset,
      crypto_amount: calculatedCrypto,
      fiat_amount: parsedFiat,
      fiat_currency: offer.fiatCurrency,
      counterparty_name: offer.merchantName,
      counterparty_tier: offer.verifiedTier,
      payment_method: currentPayment,
      status: 'LOCKED',
      escrow_contract_id: 'SMART-ESCROW-' + Math.floor(Math.random() * 1000000),
      time_remaining_seconds: 1800
    });
    
    // Create Chat Thread
    const thread = await DatabaseService.createChatThread(offer.id, offer.userId, currentUserId);
    
    // System message
    await DatabaseService.addChatMessage(
      thread.id, 
      'SYSTEM', 
      \`Escrow locked for \${calculatedCrypto.toFixed(2)} \${offer.asset} against \${parsedFiat.toLocaleString()} \${offer.fiatCurrency}\`,
      true
    );

    setEscrowId(escrow.id);
    setThreadId(thread.id);
    setLoading(false);
    setTradeStep('escrow_locked');
  };

  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<any[]>([]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatMessage.trim() || !threadId) return;
    const currentUserId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';
    
    await DatabaseService.addChatMessage(threadId, currentUserId, chatMessage);
    
    setChatHistory([...chatHistory, { text: chatMessage, sender: 'You', time: new Date().toLocaleTimeString() }]);
    setChatMessage('');
  };
`;

content = content.replace(/const handleInitiateTrade = \(\) => \{\n    setTradeStep\('escrow_locked'\);\n  \};/, newLogic);

// Add loading state to button
content = content.replace(/<button\n\s*onClick=\{handleInitiateTrade\}\n\s*disabled=\{isOutOfLimits\}/, `<button\n              onClick={handleInitiateTrade}\n              disabled={isOutOfLimits || loading}`);
content = content.replace(/Lock Escrow & Begin Trade/, '{loading ? "Securing Escrow on DB..." : "Lock Escrow & Begin Trade"}');

// Replace static chat with dynamic chat
const oldChatUI = `<div className="mt-4 p-4 rounded-xl bg-[#090d15] border border-white/10 h-48 overflow-y-auto font-mono text-[10px] space-y-3">
                    <div className="text-center text-neutral-500 mb-4">Secure End-to-End Encrypted Chat Initiated</div>
                    
                    <div className="flex gap-3 text-emerald-400">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <div>
                        <div className="font-bold mb-1">System (Escrow Oracle)</div>
                        <div className="text-neutral-300">Escrow locked. {offer.tradeType === 'SELL' ? 'Buyer' : 'Seller'} has 30 minutes to complete the fiat transfer. Do not release crypto before verifying funds.</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3 flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Type a message to the counterparty..." 
                      className="flex-1 bg-[#05070a] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-white/30"
                    />
                    <button className={\`px-4 py-2 rounded-lg font-bold text-xs font-mono transition-colors \${theme.btnPrimaryClass} \${theme.btnPrimaryHoverClass}\`}>
                      Send
                    </button>
                  </div>`;

const newChatUI = `<div className="mt-4 p-4 rounded-xl bg-[#090d15] border border-white/10 h-48 overflow-y-auto font-mono text-[10px] space-y-3 flex flex-col">
                    <div className="text-center text-neutral-500 mb-4">Secure End-to-End Encrypted Chat Initiated</div>
                    
                    <div className="flex gap-3 text-emerald-400">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <div>
                        <div className="font-bold mb-1">System (Escrow Oracle)</div>
                        <div className="text-neutral-300">Escrow locked. {offer.tradeType === 'SELL' ? 'Buyer' : 'Seller'} has 30 minutes to complete the fiat transfer. Do not release crypto before verifying funds.</div>
                      </div>
                    </div>

                    {chatHistory.map((msg, i) => (
                      <div key={i} className="flex gap-3 text-neutral-200 justify-end">
                        <div className="text-right">
                          <div className="font-bold mb-1 text-white">{msg.sender} <span className="text-[8px] text-neutral-500 font-normal">{msg.time}</span></div>
                          <div className="bg-[#05070a] border border-white/10 p-2 rounded-lg inline-block">{msg.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <form onSubmit={handleSendMessage} className="mt-3 flex gap-2">
                    <input 
                      type="text" 
                      value={chatMessage}
                      onChange={e => setChatMessage(e.target.value)}
                      placeholder="Type a message to the counterparty..." 
                      className="flex-1 bg-[#05070a] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-white/30"
                    />
                    <button type="submit" className={\`px-4 py-2 rounded-lg font-bold text-xs font-mono transition-colors \${theme.btnPrimaryClass} \${theme.btnPrimaryHoverClass}\`}>
                      Send
                    </button>
                  </form>`;

const escapeRegex = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
content = content.replace(new RegExp(escapeRegex(oldChatUI.replace(/\\/g, ''))), newChatUI);

// Hook up 'handleConfirmSettlement' to Supabase
const newSettlement = `
  const handleConfirmSettlement = async () => {
    setLoading(true);
    await DatabaseService.updateEscrowStatus(escrowId, 'FIAT_SENT');
    
    // Notify via Chat
    await DatabaseService.addChatMessage(threadId, 'SYSTEM', 'Buyer has marked the fiat payment as SENT. Waiting for Seller confirmation to release crypto.', true);
    
    setLoading(false);
    setTradeStep('settled');
  };
`;
content = content.replace(/const handleConfirmSettlement = \(\) => \{\n    setTradeStep\('settled'\);\n  \};/, newSettlement);
content = content.replace(/<button\n\s*onClick=\{handleConfirmSettlement\}\n\s*className="w-full py-4 rounded-xl text-black bg-emerald-400 hover:bg-emerald-300 font-bold font-mono transition-colors flex items-center justify-center gap-2"/, `<button onClick={handleConfirmSettlement} disabled={loading} className="w-full py-4 rounded-xl text-black bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 font-bold font-mono transition-colors flex items-center justify-center gap-2"`);
content = content.replace(/I Have Transferred {parsedFiat\.toLocaleString\(\)} {offer\.fiatCurrency}/, '{loading ? "Updating Escrow..." : `I Have Transferred ${parsedFiat.toLocaleString()} ${offer.fiatCurrency}`}');


fs.writeFileSync('src/components/TradeModal.tsx', content);
