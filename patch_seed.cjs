const fs = require('fs');
let content = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

// Find the seed button or logic, we can just look for where we seed users.
if (content.includes("await supabase.from('users').insert")) {
   console.log("Found users insert!");
}
