const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace("import { TrustStats } from './components/TrustStats';", "import { TrustStats } from './components/TrustStats';\nimport { LandingMarketplace } from './components/LandingMarketplace';");

content = content.replace("{/* 3. Trust & Reserve Stats */}", "{/* 2.5 Live P2P Ads Market */}\n        <LandingMarketplace onLoginClick={handleOpenMerchantLogin} />\n\n        {/* 3. Trust & Reserve Stats */}");

fs.writeFileSync('src/App.tsx', content);
