import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

# Add ArrowLeft to lucide-react imports if not there
if 'ArrowLeft' not in content:
    content = content.replace('ArrowRight,', 'ArrowRight,\n  ArrowLeft,')
if 'Plus,' not in content:
    content = content.replace('PlusCircle,', 'PlusCircle,\n  Plus,')

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)
print("Imports updated.")
