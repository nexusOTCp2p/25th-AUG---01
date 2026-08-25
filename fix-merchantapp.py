import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

if "import { CustomDropdown }" not in content:
    content = content.replace("import React", "import { CustomDropdown } from './CustomDropdown';\nimport React")

pattern = re.compile(r'\{/\* Search \*/\}.*?\{/\* Sort Order \*/\}.*?</div>', re.DOTALL)

replacement = """{/* Payment Rails Filter */}
                <div className="sm:col-span-6">
                  <CustomDropdown
                    value={selectedPaymentMethod}
                    onChange={setSelectedPaymentMethod}
                    options={[
                      { label: 'All Payment Rails (UPI, IMPS, RTGS)', value: 'ALL' },
                      ...paymentMethodsList.map(pm => ({ label: pm, value: pm }))
                    ]}
                  />
                </div>

                {/* Sort Order */}
                <div className="sm:col-span-6">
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
                </div>"""

new_content = pattern.sub(replacement, content, count=1)
if new_content != content:
    with open('src/components/MerchantApp.tsx', 'w') as f:
        f.write(new_content)
    print("Replaced select and removed search in MerchantApp.tsx.")
else:
    print("Pattern not found!")
