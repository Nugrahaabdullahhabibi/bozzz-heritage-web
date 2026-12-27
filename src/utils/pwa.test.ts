import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const publicDir = path.resolve(process.cwd(), 'public');

test('manifest.json contains all required Bozzz PWA fields and valid icon declarations', () => {
  const manifestPath = path.join(publicDir, 'manifest.json');
  assert.ok(fs.existsSync(manifestPath), 'public/manifest.json should exist');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.name, 'Bozzz');
  assert.equal(manifest.short_name, 'Bozzz');
  assert.ok(manifest.short_name.length <= 12);
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.scope, '/');
  assert.equal(manifest.id, '/');
  assert.match(manifest.theme_color, /^#[0-9A-Fa-f]{6}$/);
  assert.match(manifest.background_color, /^#[0-9A-Fa-f]{6}$/);

  const sizes = manifest.icons.map((i: { sizes: string }) => i.sizes);
  assert.ok(sizes.includes('192x192'), 'Must include 192x192 icon');
  assert.ok(sizes.includes('512x512'), 'Must include 512x512 icon');

  const anyIcons = manifest.icons.filter(
    (i: { purpose?: string }) => i.purpose === 'any'
  );
  const maskableIcons = manifest.icons.filter(
    (i: { purpose?: string }) => i.purpose === 'maskable'
  );
  assert.ok(anyIcons.length >= 2, 'Must provide separate any icons');
  assert.ok(maskableIcons.length >= 1, 'Must provide a dedicated maskable icon');
  assert.ok(
    manifest.icons.every(
      (i: { purpose?: string }) => i.purpose !== 'any maskable'
    ),
    'Should not mix any and maskable on the same icon entry'
  );

  for (const icon of manifest.icons as { src: string }[]) {
    const filePath = path.join(publicDir, icon.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(filePath), `Icon file missing: ${icon.src}`);
  }
});

test('service worker, offline fallback, and apple-touch-icon exist and index.html wires them', () => {
  const swPath = path.join(publicDir, 'sw.js');
  const offlinePath = path.join(publicDir, 'offline.html');
  const appleIconPath = path.join(publicDir, 'apple-touch-icon.png');
  const htmlPath = path.resolve(process.cwd(), 'index.html');

  assert.ok(fs.existsSync(swPath), 'public/sw.js should exist');
  assert.ok(fs.existsSync(offlinePath), 'public/offline.html should exist');
  assert.ok(
    fs.existsSync(appleIconPath),
    'public/apple-touch-icon.png should exist'
  );

  const swContent = fs.readFileSync(swPath, 'utf8');
  assert.ok(swContent.includes('/offline.html'), 'SW must reference offline fallback');
  assert.ok(swContent.includes('install'), 'SW must handle install event');
  assert.ok(swContent.includes('fetch'), 'SW must handle fetch event');

  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes('rel="manifest" href="/manifest.json"'));
  assert.ok(html.includes('name="theme-color"'));
  assert.ok(html.includes('rel="apple-touch-icon"'));
  assert.ok(html.includes('/apple-touch-icon.png'));
});
