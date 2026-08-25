const fs = require('fs');
let content = fs.readFileSync('src/components/LandingMarketplace.tsx', 'utf8');

content = content.replace(/className=\\{\\\`/g, "className={`");
content = content.replace(/\\\`\\}/g, "`}");
content = content.replace(/\\\`/g, "`");

fs.writeFileSync('src/components/LandingMarketplace.tsx', content);
