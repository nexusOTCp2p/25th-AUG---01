import re

with open('src/components/OfferCard.tsx', 'r') as f:
    content = f.read()

# Remove the | and m avg
content = content.replace('<span className="text-neutral-500">|</span>', '')
content = content.replace('<span className="truncate">{offer.avgReleaseTimeMinutes}m avg</span>', '')

# Remove the % vs market span
vs_market_pattern = re.compile(r'<span className=\{`text-\[9px\].*?% vs market\s*</span>', re.DOTALL)
content = vs_market_pattern.sub('', content)

with open('src/components/OfferCard.tsx', 'w') as f:
    f.write(content)
