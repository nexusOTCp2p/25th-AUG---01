import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

# Selector 2
content = content.replace(
    'className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-xl bg-[#090d15] border border-white/10 hover:border-white/20 transition-all shadow-inner"',
    'className="flex items-center gap-2 px-[6px] py-[6px] rounded-xl bg-[#090d15] border border-white/10 hover:border-white/20 transition-all shadow-inner"'
)

# Selector 3
content = content.replace(
    'className="flex items-center justify-start gap-4"',
    'className="flex items-center justify-start gap-4 mt-[-2px] mb-[13px]"'
)

# Selector 4
content = content.replace(
    'className="p-[14px] flex flex-col gap-4 w-full"',
    'className="p-[14px] ml-0 mr-0 w-[341px] flex flex-col gap-4"'
)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)
print("Styles updated.")
