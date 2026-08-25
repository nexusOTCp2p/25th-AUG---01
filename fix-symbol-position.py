import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

pattern = re.compile(r'\{/\* Top Row: Buy / Sell Tabs \*/\}\s*<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">\s*<div className="inline-flex p-1 rounded-xl bg-\[#040609\] border border-white/10">.*?<div className="flex items-center gap-3 text-sm font-mono">\s*<span className="text-white font-bold">₹</span>\s*<span className="text-neutral-500">/</span>\s*<span className="text-emerald-400 font-bold">USDT</span>\s*</div>\s*</div>', re.DOTALL)

def replacer(match):
    original = match.group(0)
    # Re-build the structure to put the symbol next to the buttons inside the same left-aligned container
    # I'll just extract the buttons
    btn_pattern = re.compile(r'<button.*?</button>', re.DOTALL)
    buttons = btn_pattern.findall(original)
    if len(buttons) >= 2:
        return f"""{{/* Top Row: Buy / Sell Tabs */}}
              <div className="flex items-center justify-start gap-4">
                <div className="inline-flex p-1 rounded-xl bg-[#040609] border border-white/10">
                  {buttons[0]}
                  {buttons[1]}
                </div>
                <div className="flex items-center gap-2 text-xs font-mono bg-[#040609] px-3 py-2 rounded-xl border border-white/10 shadow-inner">
                  <span className="text-white font-bold">₹</span>
                  <span className="text-neutral-500">/</span>
                  <span className="text-emerald-400 font-bold">USDT</span>
                </div>
              </div>"""
    return original

new_content = pattern.sub(replacer, content, count=1)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(new_content)
print("Symbol position updated.")
