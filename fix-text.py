import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

pattern = re.compile(r'<div className="flex items-center gap-2 text-xs font-mono text-neutral-300">\s*<span>Currency: <strong className="text-white">INR \(\₹\)</strong></span>\s*<span>·</span>\s*<span>Asset: <strong className="text-emerald-400">Tether USDT</strong></span>\s*</div>', re.DOTALL)

replacement = """<div className="flex items-center gap-3 text-sm font-mono">
                  <span className="text-white font-bold">₹</span>
                  <span className="text-neutral-500">/</span>
                  <span className="text-emerald-400 font-bold">USDT</span>
                </div>"""

new_content = pattern.sub(replacement, content, count=1)

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(new_content)
print("Text replaced.")
