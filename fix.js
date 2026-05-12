const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf-8');
const lines = code.split('\n');
const startIndex = lines.findIndex(l => l.includes('<section'));
const cleanCode = lines.slice(startIndex).join('\n').replace(/  \);\n\}[\s]*$/g, '').trimEnd();
const newCode = `import { ArrowRight, MapPin } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
${cleanCode}
  );
}
`;
fs.writeFileSync('app/page.tsx', newCode);
