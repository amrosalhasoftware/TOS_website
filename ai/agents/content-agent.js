#!/usr/bin/env node
// Content-Agent entrypoint - generates draft copy from spec files (local only)

const fs = require('fs');
const path = require('path');

function extractFeature(md){
  const m = md.match(/^Feature:\s*(.+)$/m);
  return m ? m[1].trim() : 'Feature';
}

function extractOverview(md){
  const m = md.match(/Overview:\s*([\s\S]*?)\n\nAcceptance Criteria:/m);
  return m ? m[1].trim() : '';
}

async function main(){
  const args = process.argv.slice(2);
  if (args.length === 0){ console.error('Usage: content-agent <spec-file.md>'); process.exit(1); }
  const specPath = path.resolve(process.cwd(), args[0]);
  const md = fs.readFileSync(specPath, 'utf8');
  const feature = extractFeature(md);
  const overview = extractOverview(md);

  const outDir = path.resolve(process.cwd(), 'ai/output/content');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `${feature.replace(/\\s+/g,'-')}.md`);

  const draft = `# ${feature}\n\n${overview}\n\n---\nDraft marketing copy:\n\n${feature} — brief headline and 2-line description generated from spec.\n`;
  fs.writeFileSync(outPath, draft);
  console.log('Wrote content draft to', outPath);
}

main();
