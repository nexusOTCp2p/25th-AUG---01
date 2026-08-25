import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

# CSS Selector 1: Filter Control Bar
content = content.replace(
    '<div className="px-[14px] py-[16px] rounded-2xl bg-[#090d15] border border-white/10 shadow-2xl space-y-4">',
    '<div className="p-[16px] rounded-2xl bg-[#090d15] border border-white/10 shadow-2xl space-y-4">'
)

# CSS Selector 2, 3, 4: Expandable Filter wrappers (Location, Payment Rails, Sort Order)
pattern_expandable = re.compile(
    r'(\{\/\* Expandable Filters \*\/\}.*?\{/\* Location Filter \*/\}\s*)<div>(\s*<CustomDropdown\s*value=\{filterLocation\})',
    re.DOTALL
)
content = pattern_expandable.sub(r'\1<div className="p-[17px]">\2', content)

pattern_payment = re.compile(
    r'(\{/\* Payment Rails Filter \*/\}\s*)<div>(\s*<CustomDropdown\s*value=\{selectedPaymentMethod\})',
    re.DOTALL
)
content = pattern_payment.sub(r'\1<div className="p-[17px]">\2', content)

pattern_sort = re.compile(
    r'(\{/\* Sort Order \*/\}\s*)<div>(\s*<CustomDropdown\s*value=\{sortBy\})',
    re.DOTALL
)
content = pattern_sort.sub(r'\1<div className="p-[17px]">\2', content)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)

print("Dropdown wrappers updated.")
