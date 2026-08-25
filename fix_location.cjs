const fs = require('fs');
let types = fs.readFileSync('src/types.ts', 'utf8');
types = types.replace('bankName?: string;', 'bankName?: string;\n  location?: string;');
fs.writeFileSync('src/types.ts', types);

let mockData = fs.readFileSync('src/data/mockData.ts', 'utf8');
mockData = mockData.replace(/bankName: 'HDFC Bank',/g, "bankName: 'HDFC Bank',\n    location: 'Mumbai',");
mockData = mockData.replace(/bankName: 'ICICI Bank',/g, "bankName: 'ICICI Bank',\n    location: 'Delhi',");
mockData = mockData.replace(/bankName: 'SBI',/g, "bankName: 'SBI',\n    location: 'Bangalore',");
mockData = mockData.replace(/bankName: 'Axis Bank',/g, "bankName: 'Axis Bank',\n    location: 'Pune',");
fs.writeFileSync('src/data/mockData.ts', mockData);

let mkpSection = fs.readFileSync('src/components/MarketplaceSection.tsx', 'utf8');
mkpSection = mkpSection.replace(
  "// Payment method",
  `// Location filter
      if (filterLocation !== 'ALL' && offer.location) {
        if (!offer.location.toLowerCase().includes(filterLocation.toLowerCase())) return false;
      }

      // Payment method`
);
fs.writeFileSync('src/components/MarketplaceSection.tsx', mkpSection);
