#!/usr/bin/env node
// Scaffold-Agent entrypoint - creates minimal component files for a given spec feature
// Writes scaffolds to ai/output/scaffolds/<feature> for human review.

const fs = require('fs');
const path = require('path');

function ensureDir(p){ if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true }); }
function slugify(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }
function extractFeature(md) { const m = md.match(/^Feature:\s*(.+)$/m); return m ? m[1].trim() : 'feature'; }

async function main(){
  const args = process.argv.slice(2);
  if (args.length === 0) { console.error('Usage: scaffold-agent <spec-file.md>'); process.exit(1); }
  const specPath = path.resolve(process.cwd(), args[0]);
  if (!fs.existsSync(specPath)) { console.error('Spec file not found:', specPath); process.exit(1); }
  const md = fs.readFileSync(specPath, 'utf8');
  const feature = extractFeature(md);
  const name = slugify(feature);

  const outBase = path.resolve(process.cwd(), 'ai', 'output', 'scaffolds');
  const pageDir = path.join(outBase, name);
  ensureDir(pageDir);

  const tsPath = path.join(pageDir, `${name}.component.ts`);
  const htmlPath = path.join(pageDir, `${name}.component.html`);
  const scssPath = path.join(pageDir, `${name}.component.scss`);

  const ts = `// Auto-generated placeholder component for ${feature}\n\nexport interface ${name.replace(/-/g,'_')}_Props {}\n\nexport function ${name.replace(/-/g,'_')}Component(props: ${name.replace(/-/g,'_')}_Props) {\n  // Presentational component placeholder\n}\n`;
  const html = `<!-- Placeholder for ${feature} page. See specs/${path.basename(specPath)} -->\n<section>\n  <h1>${feature}</h1>\n  <p>Content scaffolded by scaffold-agent.</p>\n</section>\n`;
  const scss = `/* Styles for ${feature} placeholder */\nsection { padding: 24px; }\n`;

  fs.writeFileSync(tsPath, ts);
  fs.writeFileSync(htmlPath, html);
  fs.writeFileSync(scssPath, scss);

  // manifest
  const manifest = { feature: name, generatedAt: new Date().toISOString(), files: [tsPath, htmlPath, scssPath], sourceSpec: specPath };
  const manifestDir = path.join(outBase, 'manifests'); ensureDir(manifestDir);
  fs.writeFileSync(path.join(manifestDir, `${name}.json`), JSON.stringify(manifest, null, 2));

  // log
  const logDir = path.join(outBase, 'logs'); ensureDir(logDir);
  fs.appendFileSync(path.join(logDir, 'scaffold-agent.log'), `${new Date().toISOString()} - scaffolded ${name} from ${specPath}\n`);

  console.log('Scaffolded page:', pageDir);
}

main();
