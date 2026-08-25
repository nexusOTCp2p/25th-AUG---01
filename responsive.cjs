const fs = require('fs');
const path = require('path');

const dir = 'src/components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

const replacements = [
  // Container padding
  [/px-3 sm:px-4 lg:px-5/g, 'px-4 sm:px-6 lg:px-8'],
  [/px-4 sm:px-5 lg:px-6/g, 'px-4 sm:px-6 lg:px-8'],
  // Section padding (vertical)
  [/py-14 /g, 'py-16 md:py-20 lg:py-24 '],
  [/py-12 /g, 'py-12 md:py-16 lg:py-20 '],
  [/py-10 /g, 'py-10 md:py-12 lg:py-16 '],
  // Grid gaps
  [/gap-2/g, 'gap-3 sm:gap-4 lg:gap-6'],
  [/gap-1\.5/g, 'gap-2 sm:gap-3 lg:gap-4'],
  // Revert some of the p-3.5 on main dashboard cards to p-4 sm:p-5 lg:p-6
  [/className="p-3\.5/g, 'className="p-4 sm:p-5 lg:p-6'],
  [/className="p-3 /g, 'className="p-4 sm:p-5 '],
];

for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');
  for (const [regex, replacement] of replacements) {
    content = content.replace(regex, replacement);
  }
  fs.writeFileSync(path.join(dir, file), content);
}
console.log('done updating responsive design in src/components');
