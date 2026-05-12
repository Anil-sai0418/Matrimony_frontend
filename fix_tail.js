const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf-8');
const lines = code.split('\n');
const lastClosingTag = lines.findLastIndex(l => l.includes('</section>'));
const fixed = lines.slice(0, lastClosingTag + 1).join('\n') + '\n  );\n}\n';
fs.writeFileSync('app/page.tsx', fixed);
