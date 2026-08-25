const fs = require('fs');
let content = fs.readFileSync('src/lib/supabase.ts', 'utf8');

const txOld = `      if (escrows) {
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
      }`;
      
const txNew = `      if (escrows) {
        escrows.forEach((e: any) => {
          transactions.push({
            id: e.escrow_contract_id || e.id.substring(0, 8).toUpperCase(),
            txHash: e.id,
            tradeType: e.trade_type,
            usdtAmount: Number(e.crypto_amount),
            inrAmount: Number(e.fiat_amount),
            inrRate: Number(e.fiat_amount) / Number(e.crypto_amount),
            counterparty: 'P2P User',
            paymentMethod: e.payment_method || 'UPI',
            status: e.status,
            timestamp: e.initiated_at
          });
        });
      }`;

content = content.replace(txOld, txNew);
fs.writeFileSync('src/lib/supabase.ts', content);
