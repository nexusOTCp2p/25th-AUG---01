import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

# Selector 1
content = content.replace(
    '<div className="p-5 rounded-2xl bg-[#090d15] border border-white/10 shadow-2xl space-y-4">',
    '<div className="p-[17px] rounded-2xl bg-[#090d15] border border-white/10 shadow-2xl space-y-4">'
)

# Selector 2
content = content.replace(
    '<div className="inline-flex p-1 rounded-xl bg-[#040609] border border-white/10">',
    '<div className="inline-flex px-[3px] py-0 rounded-xl bg-[#040609] border border-white/10">'
)

# Selector 3
content = content.replace(
    '<div className="p-4 md:p-6 flex flex-col gap-4 w-full">',
    '<div className="p-[14px] flex flex-col gap-4 w-full">'
)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)

# CustomDropdown.tsx update for Selectors 4, 5, 6
with open('src/components/CustomDropdown.tsx', 'r') as f:
    cd_content = f.read()

cd_content = cd_content.replace(
    'px-3 py-2 text-xs font-mono',
    'px-[10px] py-[6px] text-xs font-mono'
)

with open('src/components/CustomDropdown.tsx', 'w') as f:
    f.write(cd_content)

print("Paddings updated.")
