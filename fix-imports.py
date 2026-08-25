with open('src/components/MarketplaceSection.tsx', 'r') as f:
    content = f.read()
content = content.replace("import { CustomDropdown }\nimport { OfferCard } from './OfferCard'; from './CustomDropdown';", "import { CustomDropdown } from './CustomDropdown';\nimport { OfferCard } from './OfferCard';")
content = content.replace("import { CustomDropdown }\nimport { OfferCard } from './OfferCard';", "import { CustomDropdown } from './CustomDropdown';\nimport { OfferCard } from './OfferCard';")
with open('src/components/MarketplaceSection.tsx', 'w') as f:
    f.write(content)

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()
content = content.replace("import { CustomDropdown }\nimport { OfferCard } from './OfferCard'; from './CustomDropdown';", "import { CustomDropdown } from './CustomDropdown';\nimport { OfferCard } from './OfferCard';")
content = content.replace("import { CustomDropdown }\nimport { OfferCard } from './OfferCard';", "import { CustomDropdown } from './CustomDropdown';\nimport { OfferCard } from './OfferCard';")
with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)
