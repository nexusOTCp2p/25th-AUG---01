import re

with open('src/components/MarketplaceSection.tsx', 'r') as f:
    content = f.read()

# 1. Add CustomDropdown import
if "import { CustomDropdown }" not in content:
    content = content.replace("import { ArrowUpRight", "import { CustomDropdown } from './CustomDropdown';\nimport { ArrowUpRight")

# 2. Fix the filters in MarketplaceSection
filter_pattern = re.compile(r'\{/\* Filters and Search Bar Component \*/\}.*?\{/\* Sort Dropdown \*/\}.*?</div>\s*</div>\s*</div>', re.DOTALL)

filter_search = """{/* Filters and Search Bar Component */}
        <div 
          id="marketplace-filter-bar"
          className="rounded-3xl bg-[#0a0d14] border border-white/10 p-5 sm:p-6 shadow-2xl mb-6 space-y-4"
        >
          {/* Top Row: Buy/Sell Switcher & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Buy / Sell Toggle Tabs */}
            <div className="inline-flex p-1 rounded-full bg-[#05070c] border border-white/10 self-start">
              <button
                id="btn-filter-buy"
                onClick={() => setSelectedTradeType('BUY')}
                className={`px-8 py-2 rounded-full text-xs font-bold font-mono transition-all ${
                  selectedTradeType === 'BUY'
                    ? 'bg-emerald-500 text-[#05070c] shadow-md shadow-emerald-500/20'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                Buy USDT
              </button>
              <button
                id="btn-filter-sell"
                onClick={() => setSelectedTradeType('SELL')}
                className={`px-8 py-2 rounded-full text-xs font-bold font-mono transition-all ${
                  selectedTradeType === 'SELL'
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                Sell USDT
              </button>
            </div>

            {/* Amount and Search Input */}
            <div className="flex flex-1 max-w-2xl gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300" />
                <input
                  id="marketplace-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search merchant, UPI ID..."
                  className="w-full h-[38px] bg-[#05070c] border border-white/10 rounded-2xl pl-10 pr-4 py-2 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              <div className="relative w-32 sm:w-48">
                <input
                  type="number"
                  placeholder="Amount (INR)"
                  value={filterAmount}
                  onChange={(e) => setFilterAmount(e.target.value)}
                  className="w-full h-[38px] bg-[#05070c] border border-white/10 rounded-2xl px-4 py-2 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Bottom Filter Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-white/[0.06]">
            
            {/* Location Selector */}
            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-300 mb-1">
                Location
              </label>
              <CustomDropdown
                value={filterLocation}
                onChange={setFilterLocation}
                options={[
                  { label: 'All Regions (India)', value: 'ALL' },
                  { label: 'India', value: 'IN' }
                ]}
              />
            </div>

            {/* Currency Selector */}
            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-300 mb-1">
                Currency
              </label>
              <div className="w-full h-[38px] bg-[#05070c] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white flex items-center justify-between">
                <span>INR (₹)</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-300 mb-1">
                Payment Method
              </label>
              <CustomDropdown
                value={selectedPaymentMethod}
                onChange={setSelectedPaymentMethod}
                options={[
                  { label: 'All Payment Rails', value: 'ALL' },
                  ...paymentMethodsList.map(pm => ({ label: pm, value: pm }))
                ]}
              />
            </div>

            {/* Sort Dropdown */}
            <div>
              <label className="block text-[10px] uppercase font-mono tracking-wider text-neutral-300 mb-1">
                Sort Order
              </label>
              <CustomDropdown
                value={sortBy}
                onChange={(val) => setSortBy(val as any)}
                options={[
                  { label: 'Price: Lowest First', value: 'price_asc' },
                  { label: 'Price: Highest First', value: 'price_desc' },
                  { label: 'Merchant Completion Rate', value: 'rating' },
                  { label: 'Completed Orders Volume', value: 'trades' }
                ]}
              />
            </div>
          </div>
        </div>"""

new_content = filter_pattern.sub(filter_search, content, count=1)
if new_content != content:
    with open('src/components/MarketplaceSection.tsx', 'w') as f:
        f.write(new_content)
    print("MarketplaceSection filters replaced successfully.")
else:
    print("Marketplace filters pattern not found!")

