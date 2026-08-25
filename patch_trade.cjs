const fs = require('fs');
let content = fs.readFileSync('src/components/TradeModal.tsx', 'utf8');

content = content.replace("interface TradeModalProps {", "interface TradeModalProps {\n  currentUserId: string;");
content = content.replace("export const TradeModal: React.FC<TradeModalProps> = ({ offer, isOpen, onClose }) => {", "export const TradeModal: React.FC<TradeModalProps> = ({ currentUserId, offer, isOpen, onClose }) => {");

content = content.replace("const currentUserId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'; // Demo User", "");
content = content.replace("const currentUserId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';", "");

fs.writeFileSync('src/components/TradeModal.tsx', content);

let appContent = fs.readFileSync('src/components/MerchantApp.tsx', 'utf8');
appContent = appContent.replace("<TradeModal", "<TradeModal currentUserId={user.id}");
appContent = appContent.replace("<TradeModal\n                        offer", "<TradeModal currentUserId={user.id}\n                        offer");
fs.writeFileSync('src/components/MerchantApp.tsx', appContent);

