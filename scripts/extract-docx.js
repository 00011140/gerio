const fs = require('fs');
const path = require('path');

const docxPath =
  process.argv[2] ||
  path.join(__dirname, '../public/reg_extract/word/document.xml');
const outPath =
  process.argv[3] || path.join(__dirname, '../lib/regulation-en.json');

let xml;
if (docxPath.endsWith('.xml')) {
  xml = fs.readFileSync(docxPath, 'utf8');
} else {
  console.error('Pass extracted word/document.xml path, or unzip .docx to reg_extract first.');
  process.exit(1);
}

const paras = [];
const pRegex = /<w:p[^>]*>([\s\S]*?)<\/w:p>/g;
let m;
while ((m = pRegex.exec(xml)) !== null) {
  const inner = m[1];
  const tRegex = /<w:t[^>]*>([\s\S]*?)<\/w:t>/g;
  const parts = [];
  let tm;
  while ((tm = tRegex.exec(inner)) !== null) {
    parts.push(tm[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
  }
  if (parts.length) paras.push(parts.join('').trim());
}

fs.writeFileSync(outPath, JSON.stringify(paras, null, 2), 'utf8');
console.log('Wrote', outPath, '—', paras.length, 'paragraphs');
