import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '<div className="fixed bottom-0 w-full bg-[#06080d]/95 backdrop-blur-xl border-t border-white/[0.08] px-4 py-2 sm:py-3 z-40 flex items-center justify-around sm:justify-center sm:gap-16 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">',
    '<div className="fixed bottom-0 w-full bg-[#06080d]/95 backdrop-blur-xl border-t border-white/[0.08] px-[13px] py-[1px] z-40 flex items-center justify-around sm:justify-center sm:gap-16 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">'
)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)

print("Updated bottom nav padding.")
