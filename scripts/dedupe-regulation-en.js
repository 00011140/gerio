const fs = require('fs');
const path = require('path');

const p = path.join(__dirname, '../lib/regulation-en.json');
let arr = JSON.parse(fs.readFileSync(p, 'utf8'));

function fixTitle(s) {
  if (!s) return s;
  return s
    .replace(/^REGULATION/, 'REGULATION — ')
    .replace(/Renaissance”/, 'Renaissance” ')
    .replace(/Olympiad“/, 'Olympiad “');
}

function fixMergedSentences(s) {
  if (!s) return s;
  return s
    .replace(/prohibited\.Representatives/g, 'prohibited. Representatives')
    .replace(/materials\.In such/g, 'materials. In such')
    .replace(/teams\.Olympiad/g, 'teams. Olympiad');
}

arr = arr.map(fixMergedSentences);
arr[0] = fixTitle(arr[0]);

if (arr.length === 114) {
  arr = [...arr.slice(0, 29), ...arr.slice(46)];
}

arr = arr.map(fixMergedSentences);

fs.writeFileSync(p, JSON.stringify(arr, null, 2), 'utf8');
console.log('Paragraphs:', arr.length);
