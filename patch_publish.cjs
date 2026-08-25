const fs = require('fs');
let content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

const oldFunc = `  const handlePublishOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPublishingOffer(true);`;

const newFunc = `  const handlePublishOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const parsedAmount = parseFloat(newOfferAmount) || 0;
    
    if (newOfferType === 'SELL' && parsedAmount > liveUser.balances.USDT) {
      alert('Insufficient USDT balance to publish this Sell offer.');
      return;
    }
    
    setIsPublishingOffer(true);`;

content = content.replace(oldFunc, newFunc);
fs.writeFileSync('src/components/MerchantApp.tsx', content);
