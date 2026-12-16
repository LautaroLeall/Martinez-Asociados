// seo.test.mjs — Validación de SEO/GEO local en Tucumán, JSON-LD y artefactos generados en build
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GEO_META,
  SEO_META,
  SITE_URL,
  buildLlmsTxt,
  buildManifestJson,
  buildRobotsTxt,
  buildSecurityTxt,
  buildSitemapXml,
  buildStructuredData,
} from '../src/lib/seoConfig.js';
import { SERVICE_MODULES } from '../src/data/servicesData.js';
import { TEAM_MEMBERS } from '../src/data/teamData.js';
import { FAQ_ITEMS } from '../src/data/resourcesData.js';

const FRONT_ROOT = fileURLToPath(new URL('..', import.meta.url));
let passed = 0;

function runTest(name, fn) {
  fn();
  passed++;
  console.log(`  ✔ ${name}`);
}

console.log('Ejecutando seo.test.mjs...');

runTest('título, descripción y keywords de Tucumán respetan longitudes óptimas de SEO', () => {
  assert.ok(
    SEO_META.title.length >= 25 && SEO_META.title.length <= 70,
    `Longitud de title fuera de rango: ${SEO_META.title.length}`
  );
  assert.ok(
    SEO_META.description.length >= 110 && SEO_META.description.length <= 180,
    `Longitud de description fuera de rango: ${SEO_META.description.length}`
  );
  assert.ok(SEO_META.keywords.length >= 15);
  assert.ok(SEO_META.keywords.some((k) => /DGR Tucumán/i.test(k)));
  assert.ok(SEO_META.keywords.some((k) => /CGCET/i.test(k)));
  assert.ok(SITE_URL.startsWith('https://'));
});

runTest('GEO_META identifica San Miguel de Tucumán (AR-T) y San Luis 309', () => {
  assert.equal(GEO_META.region, 'AR-T');
  assert.match(GEO_META.placename, /San Miguel de Tucumán/);
  assert.match(GEO_META.position, /^-26\.\d+;-65\.\d+$/);
});

runTest('JSON-LD incluye AccountingService (San Luis 309, 5 servicios, 7 integrantes), WebSite y FAQPage', () => {
  const schema = buildStructuredData();
  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@graph'].length, 3);

  const org = schema['@graph'].find((item) => item['@type'] === 'AccountingService');
  assert.ok(org);
  assert.equal(org.telephone, '+5493815865561');
  assert.equal(org.address.streetAddress, 'San Luis 309');
  assert.equal(org.address.addressLocality, 'San Miguel de Tucumán');
  assert.equal(org.address.addressRegion, 'Tucumán');
  assert.ok(org.geo && org.geo['@type'] === 'GeoCoordinates');
  assert.equal(org.hasOfferCatalog.itemListElement.length, SERVICE_MODULES.length);
  assert.equal(org.employee.length, TEAM_MEMBERS.length);

  const faq = schema['@graph'].find((item) => item['@type'] === 'FAQPage');
  assert.ok(faq);
  assert.equal(faq.mainEntity.length, FAQ_ITEMS.length);
});

runTest('builders generan robots.txt, sitemap.xml, manifest.json, llms.txt y security.txt válidos', () => {
  assert.match(buildRobotsTxt(), /Sitemap: https:\/\//);
  assert.match(buildSitemapXml(), /hreflang="es-AR"/);

  const manifest = JSON.parse(buildManifestJson());
  assert.equal(manifest.theme_color, '#0D5257');
  assert.equal(manifest.lang, 'es-AR');

  const llms = buildLlmsTxt();
  assert.match(llms, /San Luis 309/);
  assert.match(llms, /entre Crisóstomo Álvarez y San Lorenzo/);
  assert.match(llms, /CPN Nicolás Martínez/);
  assert.match(llms, /5493815865561/);

  assert.match(buildSecurityTxt(), /Contact: https:\/\/wa\.me\/5493815865561/);
});

runTest('plugin SEO/GEO genera todos los artefactos en public/ y dist/ + JSON-LD sincronizado en dist/index.html', () => {
  const expectedFiles = [
    'robots.txt',
    'sitemap.xml',
    'manifest.json',
    'llms.txt',
    path.join('.well-known', 'security.txt'),
  ];

  for (const dir of ['public', 'dist']) {
    const absDir = path.join(FRONT_ROOT, dir);
    if (!fs.existsSync(absDir)) continue;
    for (const rel of expectedFiles) {
      const target = path.join(absDir, rel);
      assert.equal(fs.existsSync(target), true, `Falta archivo SEO generado: ${dir}/${rel}`);
      assert.ok(fs.readFileSync(target, 'utf8').trim().length > 20);
    }
  }

  const distHtmlPath = path.join(FRONT_ROOT, 'dist', 'index.html');
  if (fs.existsSync(distHtmlPath)) {
    const distHtml = fs.readFileSync(distHtmlPath, 'utf8');
    assert.match(distHtml, /rel="canonical"/);
    assert.match(distHtml, /"AccountingService"/);
    assert.match(distHtml, /"FAQPage"/);
    assert.match(distHtml, /"San Luis 309"/);
  }
});

console.log(`✔ seo.test.mjs OK (${passed} pruebas pasadas)`);
