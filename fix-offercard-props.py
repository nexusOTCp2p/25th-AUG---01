with open('src/components/OfferCard.tsx', 'r') as f:
    content = f.read()

content = content.replace("onInitiateChat: (offerId: string, merchantName: string) => void;", "onInitiateChat: (offerId?: string, merchantName?: string) => void;")

with open('src/components/OfferCard.tsx', 'w') as f:
    f.write(content)
