import re

with open('src/components/MarketplaceSection.tsx', 'r') as f:
    content = f.read()

# Add import
if "import { OfferCard }" not in content:
    content = content.replace("import { CustomDropdown }", "import { CustomDropdown }\nimport { OfferCard } from './OfferCard';")

# Find the loop rendering the cards
#                 {filteredOffers.length > 0 ? (
#                  filteredOffers.map((offer) => (
#                    <div className="flex flex-col lg:grid lg:grid-cols-12 gap-4 lg:items-center"> ... </div>
#                  ))
#                ) : (

card_pattern = re.compile(r'filteredOffers\.map\(\(offer\) => \(\s*<div.*?\{/\* Trade Button Col \*/\}.*?</div>\s*</div>\s*\)\)', re.DOTALL)

replacement = """filteredOffers.map((offer) => (
                    <OfferCard
                      key={offer.id}
                      offer={offer}
                      selectedTradeType={selectedTradeType}
                      theme={theme}
                      onSelectOffer={onSelectOffer}
                      onInitiateChat={onInitiateChat}
                    />
                  ))"""

new_content = card_pattern.sub(replacement, content, count=1)

# Also fix the grid container for cards
grid_pattern = re.compile(r'<div className="divide-y divide-white/\[0\.06\]">(.*?)</div>\s*</div>\s*\{/\* Right Column: Order Form \*/\}', re.DOTALL)
# It's currently a divide-y list. Since OfferCards are complete cards with borders, a grid with gap is better.
new_content = new_content.replace('<div className="divide-y divide-white/[0.06]">', '<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">')

if new_content != content:
    with open('src/components/MarketplaceSection.tsx', 'w') as f:
        f.write(new_content)
    print("MarketplaceSection cards replaced successfully.")
else:
    print("Marketplace cards pattern not found!")

