import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const rawDir = path.join(rootDir, 'raw-scripts');
const contentDir = path.join(rootDir, 'src', 'content');

console.log('====================================================');
console.log(' UNI EXAM HUB — Script Ingestion Scanner');
console.log('====================================================\n');

if (!fs.existsSync(rawDir)) {
  console.log('Kein raw-scripts/ Ordner gefunden.');
  process.exit(0);
}

const exams = fs.readdirSync(rawDir, { withFileTypes: true }).filter(d => d.isDirectory());

for (const exam of exams) {
  const examRawPath = path.join(rawDir, exam.name);
  const files = [];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.toLowerCase().endsWith('.pdf') || entry.name.toLowerCase().endsWith('.md')) {
        files.push(path.relative(examRawPath, full));
      }
    }
  }
  walk(examRawPath);

  const examContentPath = path.join(contentDir, exam.name);
  let contentSourceText = '';
  if (fs.existsSync(examContentPath)) {
    for (const f of fs.readdirSync(examContentPath)) {
      if (f.endsWith('.ts')) {
        contentSourceText += fs.readFileSync(path.join(examContentPath, f), 'utf8');
      }
    }
  }

  console.log(`📚 Fach: ${exam.name.toUpperCase()} (${files.length} Dokumente in raw-scripts/${exam.name}/)`);
  if (files.length === 0) {
    console.log('   (Noch keine PDFs abgelegt)\n');
    continue;
  }

  for (const file of files) {
    const baseName = path.basename(file);
    const isLinked = contentSourceText.includes(baseName);
    console.log(`   ${isLinked ? '✅ [INTEGRIERT]' : '🆕 [NEU / OFFEN]'} ${file}`);
  }
  console.log('');
}
