with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

content = content.replace('p-[16px]', 'p-[11px]')
content = content.replace('p-[17px]', 'py-[13px] px-[17px]')

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)

with open('src/components/CustomDropdown.tsx', 'r') as f:
    custom_dropdown = f.read()

custom_dropdown = custom_dropdown.replace('py-[6px]', 'py-[4px]')

with open('src/components/CustomDropdown.tsx', 'w') as f:
    f.write(custom_dropdown)
print("Styles updated.")
