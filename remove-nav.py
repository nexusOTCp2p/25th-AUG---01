import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

nav_pattern = re.compile(r'\{/\* Navigation Tabs Bar \*/\}.*?</header>', re.DOTALL)
new_content = nav_pattern.sub('</header>', content, count=1)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(new_content)
print("Navigation removed.")
