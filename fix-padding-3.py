import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

# Selector 3: main
content = content.replace(
    '<main className={`flex-1 max-w-7xl w-full mx-auto px-[14px] py-[17px] space-y-5 ${activeTab !== \'dashboard\' ? \'pb-24\' : \'\'}`}>',
    '<main className={`flex-1 max-w-7xl w-full mx-auto px-[12px] pt-[14px] space-y-5 ${activeTab !== \'dashboard\' ? \'pb-[93px]\' : \'pb-[14px]\'}`}>'
)

# Selector 1: Filter Control Bar
content = content.replace(
    '<div className="p-[17px] rounded-2xl bg-[#090d15] border border-white/10 shadow-2xl space-y-4">',
    '<div className="px-[14px] py-[16px] rounded-2xl bg-[#090d15] border border-white/10 shadow-2xl space-y-4">'
)

# Selector 2: Amount Filter Wrapper
# We need to be careful to only replace the first <div className="relative"> under "Second Row: Filters"
pattern_filters = re.compile(r'(<!-- Second Row: Filters -->.*?<div className="relative")>', re.DOTALL)
# wait, it's {/* Second Row: Filters */}
pattern_filters = re.compile(r'(\{/\* Second Row: Filters \*/\}.*?<div className="relative)"', re.DOTALL)
content = pattern_filters.sub(r'\1 p-[16px]"', content)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)

print("Paddings updated 3.")
