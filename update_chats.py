import re

with open('src/components/MerchantApp.tsx', 'r') as f:
    content = f.read()

initial_chats = """
const initialChats: ChatThread[] = [
  {
    id: 'chat_001',
    merchantId: 'm_001',
    merchantName: 'CryptoKing_IN',
    userId: 'u_123',
    lastMessage: 'I have sent the payment. Please check.',
    lastMessageTimestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    unreadCount: 2,
    messages: [
      {
        id: 'msg_001',
        senderId: 'system',
        senderName: 'System',
        text: 'Order #ORD-8821 Created: Buying 500 USDT',
        timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
        isSystem: true
      },
      {
        id: 'msg_002',
        senderId: 'm_001',
        senderName: 'CryptoKing_IN',
        text: 'Hello, please send the payment to the provided UPI ID.',
        timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString()
      },
      {
        id: 'msg_003',
        senderId: 'system',
        senderName: 'System',
        text: 'Buyer marked order as Paid.',
        timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
        isSystem: true
      },
      {
        id: 'msg_004',
        senderId: 'u_123',
        senderName: 'Me',
        text: 'Checking my bank app now.',
        timestamp: new Date(Date.now() - 1000 * 60 * 6).toISOString()
      },
      {
        id: 'msg_005',
        senderId: 'm_001',
        senderName: 'CryptoKing_IN',
        text: 'I have sent the payment. Please check.',
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString()
      }
    ]
  },
  {
    id: 'chat_002',
    merchantId: 'm_002',
    merchantName: 'P2P_Express',
    userId: 'u_123',
    lastMessage: 'USDT Released. Thank you for trading!',
    lastMessageTimestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    unreadCount: 0,
    messages: [
      {
        id: 'msg_2_001',
        senderId: 'system',
        senderName: 'System',
        text: 'Order #ORD-9910 Created: Selling 1200 USDT',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString(),
        isSystem: true
      },
      {
        id: 'msg_2_002',
        senderId: 'u_123',
        senderName: 'Me',
        text: 'Payment received. Releasing crypto.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 - 1000 * 60 * 5).toISOString()
      },
      {
        id: 'msg_2_003',
        senderId: 'system',
        senderName: 'System',
        text: 'USDT Released to Buyer.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 - 1000 * 60 * 2).toISOString(),
        isSystem: true
      },
      {
        id: 'msg_2_004',
        senderId: 'm_002',
        senderName: 'P2P_Express',
        text: 'USDT Released. Thank you for trading!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      }
    ]
  },
  {
    id: 'chat_003',
    merchantId: 'm_003',
    merchantName: 'SafeTrade_Bot',
    userId: 'u_123',
    lastMessage: 'Please provide a screenshot of the transaction.',
    lastMessageTimestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    unreadCount: 1,
    messages: [
      {
        id: 'msg_3_001',
        senderId: 'system',
        senderName: 'System',
        text: 'Order #ORD-7734 Created: Buying 150 USDT',
        timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        isSystem: true
      },
      {
        id: 'msg_3_002',
        senderId: 'm_003',
        senderName: 'SafeTrade_Bot',
        text: 'Please provide a screenshot of the transaction.',
        timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString()
      }
    ]
  }
];

export const MerchantApp: React.FC<MerchantAppProps> = ({
"""

content = content.replace("export const MerchantApp: React.FC<MerchantAppProps> = ({", initial_chats)

# State initialization
content = content.replace("const [chats, setChats] = useState<ChatThread[]>([]);", "const [chats, setChats] = useState<ChatThread[]>(initialChats);")

with open('src/components/MerchantApp.tsx', 'w') as f:
    f.write(content)

print("Injected initial chats.")
