const fs = require('fs');
let content = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');

content = content.replace("await DatabaseService.createMarketOffer(createdOffer);", "await DatabaseService.createMarketOffer(createdOffer, user.id);");

fs.writeFileSync('src/components/MerchantApp.tsx', content);
