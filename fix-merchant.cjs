const fs = require('fs');

const path = 'src/components/MerchantApp.tsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Add imports
content = content.replace("import { \n  ArrowDownLeft", "import { CustomDropdown } from './CustomDropdown';\nimport { \n  ArrowDownLeft");

// 2. Add state
const stateBlockToFind = "const [searchQuery, setSearchQuery] = useState('');";
const stateBlockToAdd = "const [searchQuery, setSearchQuery] = useState('');\n  const [filterAmount, setFilterAmount] = useState('');\n  const [filterLocation, setFilterLocation] = useState('ALL');";
content = content.replace(stateBlockToFind, stateBlockToAdd);

// 3. Update filter logic
const filterLogicFind = "if (selectedPaymentMethod !== 'ALL') {\n        const matchesMethod = offer.paymentMethods.some(pm => \n          pm.toLowerCase().includes(selectedPaymentMethod.toLowerCase())\n        );\n        if (!matchesMethod) return false;\n      }";
const filterLogicAdd = filterLogicFind + `\n\n      if (filterAmount.trim()) {
        const amount = parseFloat(filterAmount);
        if (offer.minLimitFiat > amount || offer.maxLimitFiat < amount) return false;
      }
      if (filterLocation !== 'ALL' && offer.location !== filterLocation) {
        return false;
      }`;
content = content.replace(filterLogicFind, filterLogicAdd);

// Fix dependencies array of useMemo for filters
content = content.replace("selectedTradeType, selectedPaymentMethod, searchQuery, sortBy]);", "selectedTradeType, selectedPaymentMethod, searchQuery, sortBy, filterAmount, filterLocation]);");

// 4. Update the Filters UI
const filtersUiFind = `<div className="sm:col-span-4">
                  <select
                    value={selectedPaymentMethod}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                    className="w-full bg-[#05070a] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="ALL">All Payment Rails (UPI, IMPS, RTGS)</option>
                    {paymentMethodsList.map(pm => (
                      <option key={pm} value={pm}>{pm}</option>
                    ))}
                  </select>
                </div>
                {/* Sort Order */}
                <div className="sm:col-span-3">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full bg-[#05070a] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="price_asc">Price: Lowest First</option>
                    <option value="price_desc">Price: Highest First</option>
                    <option value="rating">Merchant Rating</option>
                    <option value="trades">Completed Orders</option>
                  </select>
                </div>`;

const filtersUiAdd = `{/* Payment Rails Filter */}
                <div className="sm:col-span-3">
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
                <div className="sm:col-span-2">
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
                {/* Location Filter */}
                <div className="sm:col-span-2">
                  <CustomDropdown
                    value={filterLocation}
                    onChange={setFilterLocation}
                    options={[
                      { label: 'All Regions', value: 'ALL' },
                      { label: 'India', value: 'IN' },
                      { label: 'Global', value: 'GLOBAL' }
                    ]}
                  />
                </div>
                {/* Amount Filter */}
                <div className="sm:col-span-12 md:col-span-3 mt-2 md:mt-0 relative">
                  <input
                    type="number"
                    value={filterAmount}
                    onChange={(e) => setFilterAmount(e.target.value)}
                    placeholder="Amount (INR)"
                    className="w-full bg-[#05070a] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 h-[38px]"
                  />
                </div>`;

// Wait, the grid was sm:grid-cols-12. Search is sm:col-span-5, so we have 7 columns left. Let's make it a flex wrap or change grid to flex for filters row.
const wholeFiltersRowFind = `<div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-white/[0.06]">
                
                {/* Search */}
                <div className="sm:col-span-5 relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search merchant name, UPI, bank..."
                    className="w-full bg-[#05070a] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                {/* Payment Rails Filter */}
                <div className="sm:col-span-4">
                  <select
                    value={selectedPaymentMethod}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                    className="w-full bg-[#05070a] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="ALL">All Payment Rails (UPI, IMPS, RTGS)</option>
                    {paymentMethodsList.map(pm => (
                      <option key={pm} value={pm}>{pm}</option>
                    ))}
                  </select>
                </div>
                {/* Sort Order */}
                <div className="sm:col-span-3">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full bg-[#05070a] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="price_asc">Price: Lowest First</option>
                    <option value="price_desc">Price: Highest First</option>
                    <option value="rating">Merchant Rating</option>
                    <option value="trades">Completed Orders</option>
                  </select>
                </div>
              </div>`;

const wholeFiltersRowAdd = `<div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-white/[0.06]">
                
                {/* Search */}
                <div className="md:col-span-3 relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search merchant, UPI..."
                    className="w-full h-[38px] bg-[#05070a] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                {/* Payment Rails */}
                <div className="md:col-span-3">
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
                <div className="md:col-span-2">
                  <CustomDropdown
                    value={sortBy}
                    onChange={(val) => setSortBy(val as any)}
                    options={[
                      { label: 'Sort: Lowest Price', value: 'price_asc' },
                      { label: 'Sort: Highest Price', value: 'price_desc' },
                      { label: 'Sort: Rating', value: 'rating' },
                      { label: 'Sort: Orders', value: 'trades' }
                    ]}
                  />
                </div>
                {/* Location Filter */}
                <div className="md:col-span-2">
                  <CustomDropdown
                    value={filterLocation}
                    onChange={setFilterLocation}
                    options={[
                      { label: 'All Regions', value: 'ALL' },
                      { label: 'India', value: 'IN' }
                    ]}
                  />
                </div>
                {/* Amount Filter */}
                <div className="md:col-span-2 relative">
                  <input
                    type="number"
                    value={filterAmount}
                    onChange={(e) => setFilterAmount(e.target.value)}
                    placeholder="Amount (INR)"
                    className="w-full h-[38px] bg-[#05070a] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>`;
content = content.replace(wholeFiltersRowFind, wholeFiltersRowAdd);

fs.writeFileSync(path, content);
console.log('Filters updated in MerchantApp');
