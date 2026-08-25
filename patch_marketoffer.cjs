const fs = require('fs');

// Patch types.ts
let typesContent = fs.readFileSync('src/types.ts', 'utf8');
typesContent = typesContent.replace("export interface MarketOffer {", "export interface MarketOffer {\n  merchantId?: string;");
fs.writeFileSync('src/types.ts', typesContent);

// Patch MerchantApp.tsx createdOffer
let appContent = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');
appContent = appContent.replace("const createdOffer: MarketOffer = {", "const createdOffer: MarketOffer = {\n      merchantId: user.id,");
fs.writeFileSync('src/components/MerchantApp.tsx', appContent);

// Patch supabase.ts mapOfferFromDB
let supaContent = fs.readFileSync('src/lib/supabase.ts', 'utf8');
supaContent = supaContent.replace("merchantName: row.merchant_name,", "merchantId: row.user_id,\n    merchantName: row.merchant_name,");
fs.writeFileSync('src/lib/supabase.ts', supaContent);

