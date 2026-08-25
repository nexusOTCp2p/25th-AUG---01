import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '<main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">',
    '<main className="flex-1 max-w-7xl w-full mx-auto px-[14px] py-[17px] space-y-5">'
)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)
print("Padding updated.")
