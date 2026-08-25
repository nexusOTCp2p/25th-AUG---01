import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

# Add import
if "import { OfferCard }" not in content:
    content = content.replace("import { CustomDropdown }", "import { CustomDropdown }\nimport { OfferCard } from './OfferCard';")


# 1. Live Top Offers (lines 970+)
#   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
#     {offers.slice(0, 3).map((offer) => (
#        <div key={offer.id} className="p-4 rounded-2xl bg-[#05070a] ..."> ... </div>
#     ))}
#   </div>

live_offers_pattern = re.compile(r'\{offers\.slice\(0, 3\)\.map\(\(offer\) => \(\s*<div.*?\{/\* ========================================================= \*/\}', re.DOTALL)
live_offers_replacement = """{offers.slice(0, 3).map((offer) => (
                      <OfferCard
                        key={offer.id}
                        offer={offer}
                        selectedTradeType={selectedTradeType}
                        theme={theme}
                        onSelectOffer={handleSelectOffer}
                        onInitiateChat={() => setActiveTab('chats')}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* ========================================================= */}"""

content = live_offers_pattern.sub(live_offers_replacement, content, count=1)


# 2. Marketplace Tab (lines 1223+)
#    <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3.5 bg-[#05070a] border-b border-white/[0.08] text-[11px] font-mono uppercase tracking-wider text-neutral-300">
# ...
#              {/* Table Rows */}
#              <div className="divide-y divide-white/[0.06]">
#                {filteredOffers.length > 0 ? (
#                  filteredOffers.map((offer) => (
#                    <div ... </div>

marketplace_tab_pattern = re.compile(r'\{/\* Table Header \*/\}.*?\{/\* Table Rows \*/\}\s*<div className="divide-y divide-white/\[0\.06\]">\s*\{filteredOffers\.length > 0 \? \(\s*filteredOffers\.map\(\(offer\) => \(\s*<div.*?</div>\s*\)\)\s*\) : \(', re.DOTALL)

marketplace_tab_replacement = """{/* Cards Grid */}
              <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredOffers.length > 0 ? (
                  filteredOffers.map((offer) => (
                    <OfferCard
                        key={offer.id}
                        offer={offer}
                        selectedTradeType={selectedTradeType}
                        theme={theme}
                        onSelectOffer={handleSelectOffer}
                        onInitiateChat={() => setActiveTab('chats')}
                      />
                  ))
                ) : ("""

content = marketplace_tab_pattern.sub(marketplace_tab_replacement, content, count=1)


with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)
print("MerchantApp cards replaced successfully.")

