import re

with open('src/components/OfferCard.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '<div className="flex flex-col gap-2.5 p-3.5 bg-[#090c13] rounded-2xl border border-white/[0.06] hover:border-white/10 transition-colors shadow-sm">',
    '<div className="flex flex-col gap-2.5 p-[11px] bg-[#090c13] rounded-2xl border border-white/[0.06] hover:border-white/10 transition-colors shadow-sm">'
)

with open('src/components/OfferCard.tsx', 'w') as f:
    f.write(content)

print("OfferCard padding updated.")
