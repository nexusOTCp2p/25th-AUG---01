import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

# Add state
if 'const [showFilters, setShowFilters] = useState<boolean>(false);' not in content:
    content = content.replace(
        "const [selectedTradeType, setSelectedTradeType] = useState<TradeType>('BUY');",
        "const [selectedTradeType, setSelectedTradeType] = useState<TradeType>('BUY');\n  const [showFilters, setShowFilters] = useState<boolean>(false);"
    )

pattern_filters = re.compile(r'(\{/\* Filter Control Bar \*/\}.*?)\{/\* Marketplace Offers Table \*/\}', re.DOTALL)

replacement = """{/* Filter Control Bar */}
            <div className="px-[14px] py-[16px] rounded-2xl bg-[#090d15] border border-white/10 shadow-2xl space-y-4">
              
              {/* Top Row: Buy / Sell Tabs */}
              <div className="flex items-center justify-start gap-4 mt-[-2px] mb-[13px]">
                <div className="inline-flex px-[3px] py-0 rounded-xl bg-[#040609] border border-white/10">
                  <button
                    id="merchant-filter-buy"
                    onClick={() => setSelectedTradeType('BUY')}
                    className={`px-6 py-2.5 rounded-lg text-xs font-bold font-mono transition-all ${
                      selectedTradeType === 'BUY'
                        ? `${theme.btnPrimaryClass} shadow-md`
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    Buy USDT
                  </button>
                  <button
                    id="merchant-filter-sell"
                    onClick={() => setSelectedTradeType('SELL')}
                    className={`px-6 py-2.5 rounded-lg text-xs font-bold font-mono transition-all ${
                      selectedTradeType === 'SELL'
                        ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    Sell USDT
                  </button>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono bg-[#040609] px-3 py-2 rounded-xl border border-white/10 shadow-inner">
                  <span className="text-white font-bold">₹</span>
                  <span className="text-neutral-500">/</span>
                  <span className="text-emerald-400 font-bold">USDT</span>
                </div>
              </div>

              {/* Action Row: Amount Filter + Filter Toggle */}
              <div className="flex items-center gap-3">
                {/* Amount Filter */}
                <div className="relative w-[160px] shrink-0">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 font-mono text-xs">₹</span>
                  <input
                    type="number"
                    value={filterAmount}
                    onChange={(e) => setFilterAmount(e.target.value)}
                    placeholder="Enter Amount"
                    className="w-full min-h-[38px] bg-[#040609] border border-white/10 rounded-xl pl-7 pr-3 py-2 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all shadow-inner"
                  />
                </div>
                
                {/* Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-bold transition-all border min-h-[38px] ${
                    showFilters 
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                      : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-neutral-300'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  <span>Filters</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Expandable Filters */}
              {showFilters && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-3 border-t border-white/[0.06] animate-fadeIn">
                  {/* Location Filter */}
                  <div>
                    <CustomDropdown
                      value={filterLocation}
                      onChange={setFilterLocation}
                      options={[
                        { label: 'All Locations', value: 'ALL' },
                        { label: 'India (National)', value: 'India' },
                        { label: 'Mumbai, MH', value: 'Mumbai' },
                        { label: 'New Delhi, DL', value: 'New Delhi' },
                        { label: 'Bangalore, KA', value: 'Bangalore' }
                      ]}
                    />
                  </div>

                  {/* Payment Rails Filter */}
                  <div>
                    <CustomDropdown
                      value={selectedPaymentMethod}
                      onChange={setSelectedPaymentMethod}
                      options={[
                        { label: 'All Payment Rails', value: 'ALL' },
                        ...paymentMethodsList.map(pm => ({ label: pm, value: pm }))
                      ]}
                    />
                  </div>

                  {/* Sort Order */}
                  <div>
                    <CustomDropdown
                      value={sortBy}
                      onChange={(val) => setSortBy(val as any)}
                      options={[
                        { label: 'Price: Lowest First', value: 'price_asc' },
                        { label: 'Price: Highest First', value: 'price_desc' },
                        { label: 'Merchant Rating', value: 'rating' },
                        { label: 'Completed Orders', value: 'trades' }
                      ]}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Marketplace Offers Table */}
"""
content = pattern_filters.sub(replacement, content)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)

print("Filters updated.")
