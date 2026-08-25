const fs = require('fs');
const path = require('path');

const replacements = [
    // Goal 2: Marketplace name
    [/USDT\s*<->\s*INR P2P Marketplace/gi, "P2P Marketplace"],
    [/USDT\s*&harr;\s*INR P2P Marketplace/gi, "P2P Marketplace"],
    [/USDT\s*&harr;\s*INR P2P Market/gi, "P2P Marketplace"],
    
    // Goal 3: Buttons and toggles
    [/BUY USDT \(Pay INR\)/gi, "Buy USDT"],
    [/SELL USDT \(Receive INR\)/gi, "Sell USDT"],
    [/BUY USDT \(Pay INR via UPI\/IMPS\)/gi, "Buy USDT"],
    [/SELL USDT \(Receive INR to My Bank\)/gi, "Sell USDT"],
    
    // Goal 1: Complex words
    [/Institutional/g, "Professional"],
    [/institutional/g, "professional"],
    
    [/Sovereign Escrow Protocol/g, "Secure P2P Platform"],
    [/Master Escrow Arbitrator/g, "System Admin"],
    [/Arbitration Desk/g, "Support Desk"],
    [/arbitration/gi, "support resolution"],
    [/arbiters/gi, "support agents"],
    [/Multi-Sig Escrow/gi, "Secure Escrow"],
    [/Multi-Sig Vaults/gi, "Secure Vaults"],
    [/Multi-Sig Quorum 5\/5/g, "Fully Secured"],
    [/Multi-Sig/gi, "Secure"],
    
    [/Consensus Live/g, "System Live"],
    [/Node: Zurich-Primary/g, "All Systems Operational"],
    
    [/Admin Escrow Suite/gi, "Admin Dashboard"],
    [/Master Admin Escrow Suite/gi, "Admin Dashboard"],
    [/OTCEX Professional Escrow Terminal/gi, "Admin Terminal"], // since Institutional is replaced with Professional
    [/Escrow Terminal/gi, "Admin Terminal"],
    [/Protocol Architecture/g, "Platform Architecture"],
    [/Protocol Overview/g, "Platform Overview"],
    
    [/Cryptographic smart escrow/gi, "Secure smart escrow"],
    [/cryptographic proofs/gi, "secure proofs"]
];

function processDirectory(dir) {
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let newContent = content;
            
            for (const [regex, replacement] of replacements) {
                newContent = newContent.replace(regex, replacement);
            }
            
            if (content !== newContent) {
                fs.writeFileSync(fullPath, newContent);
                console.log(`Updated: ${fullPath}`);
            }
        }
    }
}

processDirectory('src');
console.log('Simplification complete.');
