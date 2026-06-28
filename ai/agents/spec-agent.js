#!/usr/bin/env node
// Spec-Agent entrypoint - parses a spec markdown and emits test skeletons to ai/output for review.

const fs = require('fs');
const path = require('path');

function nowIso() { return new Date().toISOString(); }

function ensureDir(p){ if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true }); }

function parseSpec(md) {
  const featureMatch = md.match(/^Feature:\s*(.+)$/m);
  const feature = featureMatch ? featureMatch[1].trim() : 'Unnamed Feature';
  const acceptance = [];
  const acMatches = md.match(/^-\s+[^\n]+/gm) || [];
  acMatches.forEach(m => acceptance.push(m.replace(/^-\s+/, '').trim()));
  return { feature, acceptance };
}

function generateUnitTest(feature) {
  return `// Auto-generated unit test skeleton for ${feature}\n\ndescribe('${feature} - unit', () => {\n  test('TODO: implement unit tests based on acceptance criteria', () => {\n    expect(true).toBe(false); // failing placeholder\n  });\n});\n`;
}

function generateE2E(feature) {
  return `// Auto-generated e2e test skeleton for ${feature}\n\n// TODO: Implement Cypress test that follows acceptance criteria\n// This test should fail until the UI is implemented.\n`;
}

function writeOutputs(featureSlug, unitContent, e2eContent, srcSpecPath){
  const outBase = path.resolve(process.cwd(), 'ai', 'output');
  const unitDir = path.join(outBase, 'tests', 'unit');
  const e2eDir = path.join(outBase, 'tests', 'e2e');
  ensureDir(unitDir); ensureDir(e2eDir);

  const unitPath = path.join(unitDir, `${featureSlug}.spec.js`);
  const e2ePath = path.join(e2eDir, `${featureSlug}.e2e.js`);

  fs.writeFileSync(unitPath, unitContent);
  fs.writeFileSync(e2ePath, e2eContent);

  // manifest
  const manifestDir = path.join(outBase, 'manifests'); ensureDir(manifestDir);
  const manifest = {
    feature: featureSlug,
    generatedAt: nowIso(),
    sourceSpec: srcSpecPath,
    files: [unitPath, e2ePath]
  };
  const manifestPath = path.join(manifestDir, `${featureSlug}.json`);
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

  // log run
  const logDir = path.join(outBase, 'logs'); ensureDir(logDir);
  const logPath = path.join(logDir, 'spec-agent.log');
  const logEntry = `${nowIso()} - spec-agent generated for ${featureSlug} from ${srcSpecPath} -> ${manifestPath}\n`;
  fs.appendFileSync(logPath, logEntry);

  return { unitPath, e2ePath, manifestPath };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) { console.error('Usage: spec-agent <spec-file.md>'); process.exit(1); }
  const specPath = path.resolve(process.cwd(), args[0]);
  if (!fs.existsSync(specPath)) { console.error('Spec file not found:', specPath); process.exit(1); }

  const md = fs.readFileSync(specPath, 'utf8');
  const parsed = parseSpec(md);
  const featureSlug = parsed.feature.replace(/\s+/g, '-').toLowerCase();

  const unit = generateUnitTest(parsed.feature);
  const e2e = generateE2E(parsed.feature);

  const out = writeOutputs(featureSlug, unit, e2e, specPath);
  console.log('Wrote:', out.manifestPath);
}

main();
