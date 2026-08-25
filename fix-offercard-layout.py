import re

with open('src/components/OfferCard.tsx', 'r') as f:
    content = f.read()

# Replace Middle Row
middle_row_pattern = re.compile(r'\{/\* Middle Row: Stats Grid \*/\}.*?\{/\* Bottom Row:', re.DOTALL)
middle_row_replacement = """{/* Middle Row: Stats */}
      <div className="flex flex-col gap-2 font-mono border-t border-white/[0.04] pt-2.5 w-full">
        <div className="flex justify-between items-center w-full">
          <span className="text-neutral-500 font-bold text-xs uppercase tracking-wider">Available (USDT)</span>
          <span className="text-white font-extrabold text-sm">{offer.availableAmount.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center w-full">
          <span className="text-neutral-500 font-bold text-xs uppercase tracking-wider">Order Limits (INR)</span>
          <span className="text-white font-extrabold text-sm">₹{offer.minLimitFiat.toLocaleString()} - ₹{offer.maxLimitFiat.toLocaleString()}</span>
        </div>
      </div>

      {/* Bottom Row:"""

new_content = middle_row_pattern.sub(middle_row_replacement, content, count=1)

with open('src/components/OfferCard.tsx', 'w') as f:
    f.write(new_content)
print("OfferCard replaced.")
