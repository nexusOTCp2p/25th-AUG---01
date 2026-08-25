import re

with open('src/components/OfferCard.tsx', 'r') as f:
    content = f.read()

# Merchant Name
content = content.replace('<span className="text-xs font-bold text-white truncate">{offer.merchantName}</span>', '<span className="text-sm font-extrabold text-white truncate">{offer.merchantName}</span>')

# Stats (Orders & Comp) - change text-[9px] to text-xs and font-semibold
content = content.replace('className="flex items-center gap-1.5 text-[9px] font-mono text-neutral-400 mt-0.5"', 'className="flex items-center gap-2 text-xs font-mono font-semibold text-neutral-400 mt-0.5"')

# Price
content = content.replace('<span className="text-sm font-extrabold text-white">₹{offer.pricePerUnit.toFixed(2)}</span>', '<span className="text-lg font-extrabold text-emerald-400">₹{offer.pricePerUnit.toFixed(2)}</span>')

# Payment Rails
content = content.replace('className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] text-neutral-300 border border-white/[0.06]"', 'className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-white/[0.04] text-neutral-200 border border-white/[0.08]"')

with open('src/components/OfferCard.tsx', 'w') as f:
    f.write(content)
print("OfferCard sizes replaced.")
