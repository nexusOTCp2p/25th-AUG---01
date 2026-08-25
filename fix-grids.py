import re

# Fix MarketplaceSection
with open('src/components/MarketplaceSection.tsx', 'r') as f:
    ms_content = f.read()

ms_content = ms_content.replace('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4', 'flex flex-col gap-4 w-full')

with open('src/components/MarketplaceSection.tsx', 'w') as f:
    f.write(ms_content)


# Fix MerchantApp
with open('src/components/MerchantApp.tsx', 'r') as f:
    ma_content = f.read()

ma_content = ma_content.replace('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4', 'flex flex-col gap-4 w-full')

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(ma_content)

print("Grids fixed.")
