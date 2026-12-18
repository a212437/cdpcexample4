/**
 * Check internal links and anchors in the built site.
 * Run after `npm run build`: npm run audit:links
 */
import { readdir, readFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const BASE = '/cdpcexample4';
const siteOrigin = 'https://a212437.github.io';

if (!existsSync(DIST)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

function toPosix(value) {
  return value.split(path.sep).join('/');
}

function cleanUrl(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function resolveDiskPath(urlPath) {
  let relative = cleanUrl(urlPath.split('?')[0].split('#')[0]);
  if (!relative) return null;
  if (relative === BASE) relative = '/';
  else if (relative.startsWith(`${BASE}/`)) relative = relative.slice(BASE.length);
  if (!relative.startsWith('/')) relative = `/${relative}`;
  const withoutLeadingSlash = relative.replace(/^\/+/, '');
  const candidate = path.join(DIST, ...withoutLeadingSlash.split('/'));

  const candidates = [];
  if (relative.endsWith('/')) {
    candidates.push(path.join(candidate, 'index.html'));
  } else {
    candidates.push(candidate);
    candidates.push(`${candidate}.html`);
    candidates.push(path.join(candidate, 'index.html'));
  }
  return candidates.find((item) => existsSync(item) && statSync(item).isFile()) ?? null;
}

function anchorsIn(html) {
  const ids = new Set();
  for (const match of html.matchAll(/\bid=["']([^"']+)["']/g)) ids.add(match[1]);
  for (const match of html.matchAll(/\bname=["']([^"']+)["']/g)) ids.add(match[1]);
  return ids;
}

const files = await walk(DIST);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const pageCache = new Map();
const missing = [];
let internalLinks = 0;
let externalLinks = 0;
let anchors = 0;

async function htmlAt(file) {
  if (!pageCache.has(file)) pageCache.set(file, await readFile(file, 'utf8'));
  return pageCache.get(file);
}

for (const file of htmlFiles) {
  const html = await htmlAt(file);
  const page = `/${toPosix(path.relative(DIST, file))}`;
  const values = new Set();

  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) values.add(match[1]);
  for (const match of html.matchAll(/\bsrcset=["']([^"']+)["']/g)) {
    for (const part of match[1].split(',')) {
      const url = part.trim().split(/\s+/)[0];
      if (url) values.add(url);
    }
  }
  for (const match of html.matchAll(/<meta[^>]+http-equiv=["']refresh["'][^>]*content=["'][^"']*url=([^"';]+)/gi)) {
    values.add(match[1]);
  }

  for (const value of values) {
    const url = value.trim();
    if (!url || url.startsWith('data:') || url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('javascript:')) continue;
    if (url.startsWith(siteOrigin)) {
      externalLinks++;
      continue;
    }
    if (/^(?:https?:)?\/\//i.test(url)) {
      externalLinks++;
      continue;
    }

    internalLinks++;
    const [pathPart, hash] = url.split('#');
    let targetFile = file;

    if (pathPart.startsWith('/') && !pathPart.startsWith('//') && pathPart !== `${BASE}/` && !pathPart.startsWith(`${BASE}/`) && pathPart !== BASE) {
      missing.push(`${page} → ${url} (root-relative path is missing the ${BASE} base)`);
      continue;
    }

    if (pathPart && pathPart !== '?') {
      targetFile = resolveDiskPath(pathPart) ?? '';
    }

    if (!targetFile) {
      missing.push(`${page} → ${url} (file not found)`);
      continue;
    }

    if (hash) {
      anchors++;
      const targetHtml = targetFile.endsWith('.html') ? await htmlAt(targetFile) : '';
      if (targetHtml && !anchorsIn(targetHtml).has(cleanUrl(hash))) {
        missing.push(`${page} → ${url} (anchor not found)`);
      }
    }
  }
}

console.log(`Checked ${htmlFiles.length} HTML files.`);
console.log(`Internal links: ${internalLinks}; external links: ${externalLinks}; anchors: ${anchors}.`);
if (missing.length) {
  console.error(`\n${missing.length} problem${missing.length === 1 ? '' : 's'}:`);
  for (const problem of [...new Set(missing)]) console.error(`- ${problem}`);
  process.exit(1);
}
console.log('No broken internal links or anchors found.');
