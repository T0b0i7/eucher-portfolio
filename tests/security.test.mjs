// Vérifications statiques du durcissement (P5).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { repoRoot } from './helpers.mjs';

const config = JSON.parse(fs.readFileSync(path.join(repoRoot, 'vercel.json'), 'utf8'));
const headers = (config.headers || []).flatMap((rule) => rule.headers || []);
const keys = new Set(headers.map((h) => h.key));
const indexHtml = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
const readme = fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf8');

test('p5 : en-têtes de sécurité Vercel', () => {
  for (const key of ['X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy']) {
    assert.ok(keys.has(key), 'en-tête manquant : ' + key);
  }
  const nosniff = headers.find((h) => h.key === 'X-Content-Type-Options');
  assert.equal(nosniff.value, 'nosniff');
  assert.ok(headers.some((h) => h.key === 'Cache-Control' && /max-age=/.test(h.value)));
});

test('p6 : HSTS et CSP protègent toutes les réponses du site', () => {
  const hsts = headers.find((h) => h.key === 'Strict-Transport-Security');
  const csp = headers.find((h) => h.key === 'Content-Security-Policy');
  assert.equal(hsts.value, 'max-age=31536000');
  assert.ok(csp);

  const directives = Object.fromEntries(csp.value.split(';').map((entry) => {
    const [name, ...values] = entry.trim().split(/\s+/);
    return [name, values];
  }));
  assert.ok(directives['default-src'].includes("'self'"));
  assert.ok(directives['object-src'].includes("'none'"));
  assert.ok(directives['frame-ancestors'].includes("'self'"));
  assert.ok(!directives['script-src'].includes("'unsafe-inline'"));

  const inlineScripts = [...indexHtml.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [, script] of inlineScripts) {
    const hash = createHash('sha256').update(script).digest('base64');
    assert.ok(directives['script-src'].includes(`'sha256-${hash}'`), 'inline script must be pinned by CSP hash');
  }
});

test('p6 : CDN scripts use fixed versions and verified SRI hashes', () => {
  assert.match(indexHtml, /@emailjs\/browser@4\.4\.1\/dist\/email\.min\.js/);
  assert.match(indexHtml, /integrity="sha384-SALc35EccAf6RzGw4iNsyj7kTPr33K7RoGzYu\+7heZhT8s0GZouafRiCg1qy44AS"/);
  assert.match(indexHtml, /crossorigin="anonymous"/);

  for (const file of ['assets/js/remote.js', 'assets/js/visitors.js']) {
    const source = fs.readFileSync(path.join(repoRoot, file), 'utf8');
    assert.match(source, /@supabase\/supabase-js@2\.120\.0\/dist\/umd\/supabase\.js/);
    assert.match(source, /\.integrity\s*=\s*'sha384-52qrr4g2otI6DO3GY9aVkrMvpcIQmZsUFXzMF3SqV\/x7cWDxfdXmNBaNj1lio1MV'/);
    assert.match(source, /\.crossOrigin\s*=\s*'anonymous'/);
  }

  const motion = fs.readFileSync(path.join(repoRoot, 'assets/js/skills-motion.js'), 'utf8');
  assert.match(motion, /motion@11\.15\.0\/\+esm/);
});

test('p6 : ancien import SQL dangereux arrêté avant toute écriture', () => {
  const legacyImport = fs.readFileSync(path.join(repoRoot, 'supabase/import-projects.sql'), 'utf8');
  const guard = legacyImport.indexOf('raise exception');
  const archiveStart = legacyImport.indexOf('/*');
  const upsert = legacyImport.indexOf('insert into public.portfolio');
  const archiveEnd = legacyImport.lastIndexOf('*/');
  assert.ok(guard >= 0 && guard < archiveStart && archiveStart < upsert && upsert < archiveEnd, 'the legacy import must fail before and comment out its partial portfolio upsert');
  assert.match(legacyImport.slice(0, upsert), /disabled|obsolete|deprecated/i);
});

test('p6 : les Edge Functions exigent une allowlist CORS documentée', () => {
  for (const file of [
    'supabase/functions/github-sync/index.ts',
    'supabase/functions/github-inventory/index.ts',
    'supabase/functions/jarvis/index.ts'
  ]) {
    const source = fs.readFileSync(path.join(repoRoot, file), 'utf8');
    assert.match(source, /corsForOrigin/);
    assert.match(source, /PORTFOLIO_ALLOWED_ORIGINS/);
    assert.doesNotMatch(source, /Access-Control-Allow-Origin['"]\s*:\s*['"]\*['"]/);
  }
  assert.match(readme, /PORTFOLIO_ALLOWED_ORIGINS/);
  assert.match(readme, /supabase secrets set/);
  assert.match(readme, /GITHUB_WEBHOOK_SECRET/);
});

test('p6 : les webhooks vérifient la signature sur le corps HTTP brut', () => {
  const source = fs.readFileSync(path.join(repoRoot, 'supabase/functions/github-sync/index.ts'), 'utf8');
  assert.match(source, /const rawBody = await req\.text\(\)/);
  assert.match(source, /verifyGitHubSignature\(rawBody, secret, signature\)/);
  assert.match(source, /if \(!await verifyGitHubSignature/);
});
