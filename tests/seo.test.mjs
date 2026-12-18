// seo.test.mjs — Validación de SEO/GEO local en Tucumán, OG WhatsApp, íconos iOS/PWA y artefactos de build
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_SITE_URL,
  GEO_META,
  SEO_IMAGES,
  SEO_META,
  SITE_URL,
  buildLlmsTxt,
  buildManifestJson,
  buildRobotsTxt,
  buildSecurityTxt,
  buildSitemapXml,
  buildStructuredData,
} from '../src/lib/seoConfig.js';
import { SERVICE_CATEGORY_TABS, SERVICE_MODULES } from '../src/data/servicesData.js';
import { TEAM_MEMBERS } from '../src/data/teamData.js';
import { FAQ_ITEMS } from '../src/data/faqData.js';

const FRONT_ROOT = fileURLToPath(new URL('..', import.meta.url));
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
let passed = 0;

function runTest(name, fn) {
  fn();
  passed++;
  console.log(`  ✔ ${name}`);
}

function readPngDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  assert.ok(buf.subarray(0, 8).equals(PNG_MAGIC), `${path.basename(filePath)} no es un PNG válido`);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bytes: buf.length,
  };
}

console.log('Ejecutando seo.test.mjs...');

runTest('dominio activo, título, descripción y keywords de Tucumán respetan longitudes óptimas', () => {
  assert.equal(DEFAULT_SITE_URL, 'https://martinez-asociadoss.vercel.app');
  assert.ok(SITE_URL.startsWith('https://'));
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
});

runTest('GEO_META identifica San Miguel de Tucumán (AR-T) y San Luis 309', () => {
  assert.equal(GEO_META.region, 'AR-T');
  assert.match(GEO_META.placename, /San Miguel de Tucumán/);
  assert.match(GEO_META.position, /^-26\.\d+;-65\.\d+$/);
});

runTest('JSON-LD incluye AccountingService (logo PNG, og-banner, San Luis 309, 5 servicios, 7 integrantes), WebSite y FAQPage', () => {
  const schema = buildStructuredData();
  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@graph'].length, 3);

  const org = schema['@graph'].find((item) => item['@type'] === 'AccountingService');
  assert.ok(org);
  assert.equal(org.telephone, '+5493815865561');
  assert.equal(org.logo.url, `${SITE_URL}${SEO_IMAGES.icon512}`);
  assert.equal(org.image.url, `${SITE_URL}${SEO_IMAGES.ogBanner}`);
  assert.equal(org.address.streetAddress, 'San Luis 309');
  assert.equal(org.address.addressLocality, 'San Miguel de Tucumán');
  assert.equal(org.address.addressRegion, 'Tucumán');
  assert.ok(org.geo && org.geo['@type'] === 'GeoCoordinates');
  assert.equal(org.hasOfferCatalog.itemListElement.length, SERVICE_MODULES.length);
  assert.equal(org.employee.length, TEAM_MEMBERS.length);

  const faq = schema['@graph'].find((item) => item['@type'] === 'FAQPage');
  assert.ok(faq);
  assert.equal(faq.mainEntity.length, FAQ_ITEMS.length);
  assert.ok(faq.mainEntity.length >= 10, 'FAQPage debe incluir el catálogo completo de faqData.js');
  assert.ok(faq.mainEntity.some((q) => /\$20\.000/.test(q.acceptedAnswer.text)));
});

runTest('builders generan robots.txt, sitemap.xml con image:image, manifest.json con PNGs, llms.txt y security.txt válidos', () => {
  const robots = buildRobotsTxt();
  assert.match(robots, /Allow: \/og-banner\.png/);
  assert.match(robots, /Sitemap: https:\/\//);

  const sitemap = buildSitemapXml();
  assert.match(sitemap, /hreflang="es-AR"/);
  assert.match(sitemap, /<image:loc>https:\/\/.*\/og-banner\.png<\/image:loc>/);
  assert.equal(
    /&(?!amp;|lt;|gt;|quot;|apos;)/.test(sitemap),
    false,
    'sitemap.xml no debe contener caracteres & sin escapar'
  );

  const manifest = JSON.parse(buildManifestJson());
  assert.equal(manifest.theme_color, '#08565E');
  assert.equal(manifest.background_color, '#F4F3EB');
  assert.equal(manifest.lang, 'es-AR');
  assert.ok(manifest.icons.some((icon) => icon.src === '/icon-192.png' && icon.sizes === '192x192'));
  assert.ok(manifest.icons.some((icon) => icon.src === '/icon-512.png' && icon.sizes === '512x512'));
  assert.ok(manifest.icons.some((icon) => icon.purpose === 'maskable'));

  const llms = buildLlmsTxt();
  assert.match(llms, /San Luis 309/);
  assert.match(llms, /entre Crisóstomo Álvarez y San Lorenzo/);
  assert.match(llms, /CPN Nicolás Martínez/);
  assert.match(llms, /5493815865561/);

  assert.match(buildSecurityTxt(), /Contact: https:\/\/wa\.me\/5493815865561/);
});

runTest('activos visuales iOS, favicon.ico, PWA, og-banner (<100KB WhatsApp), logos recortados y fotos del equipo', () => {
  const pngSpecs = [
    { file: 'og-banner.png', w: 1200, h: 630, maxBytes: 100 * 1024 },
    { file: 'apple-touch-icon.png', w: 180, h: 180, maxBytes: 50 * 1024 },
    { file: 'icon-192.png', w: 192, h: 192, maxBytes: 50 * 1024 },
    { file: 'icon-512.png', w: 512, h: 512, maxBytes: 100 * 1024 },
    { file: 'icon-maskable-512.png', w: 512, h: 512, maxBytes: 100 * 1024 },
    { file: 'favicon-32x32.png', w: 32, h: 32, maxBytes: 15 * 1024 },
    { file: 'favicon-16x16.png', w: 16, h: 16, maxBytes: 10 * 1024 },
  ];

  for (const spec of pngSpecs) {
    const filePath = path.join(FRONT_ROOT, 'public', spec.file);
    assert.equal(fs.existsSync(filePath), true, `Falta icono/imagen: public/${spec.file}`);
    const info = readPngDimensions(filePath);
    assert.equal(info.width, spec.w, `Ancho inesperado en ${spec.file}: ${info.width}`);
    assert.equal(info.height, spec.h, `Alto inesperado en ${spec.file}: ${info.height}`);
    assert.ok(
      info.bytes <= spec.maxBytes,
      `${spec.file} pesa ${Math.round(info.bytes / 1024)} KB (límite ${Math.round(spec.maxBytes / 1024)} KB)`
    );
  }

  const icoPath = path.join(FRONT_ROOT, 'public', 'favicon.ico');
  assert.equal(fs.existsSync(icoPath), true, 'Falta public/favicon.ico');
  const icoBuf = fs.readFileSync(icoPath);
  assert.equal(icoBuf.readUInt16LE(0), 0);
  assert.equal(icoBuf.readUInt16LE(2), 1);
  assert.ok(icoBuf.readUInt16LE(4) >= 2, 'favicon.ico debe contener múltiples tamaños');

  const brandAssets = [
    'monogram-slate.png',
    'monogram-white.png',
    'monogram-cream.png',
    'logo-horizontal-white.png',
    'logo-vertical-white.png',
  ];
  for (const file of brandAssets) {
    const absBrand = path.join(FRONT_ROOT, 'public', 'images', 'brand', file);
    assert.equal(fs.existsSync(absBrand), true, `Falta logo oficial recortado: public/images/brand/${file}`);
    const info = readPngDimensions(absBrand);
    assert.ok(info.bytes <= 40 * 1024, `${file} supera 40 KB (${Math.round(info.bytes / 1024)} KB)`);
  }

  const teamDir = path.join(FRONT_ROOT, 'public', 'images', 'team');
  const teamFiles = fs.readdirSync(teamDir).filter((f) => f.endsWith('.jpg'));
  assert.equal(teamFiles.length, 6);
  for (const file of teamFiles) {
    const stat = fs.statSync(path.join(teamDir, file));
    assert.ok(
      stat.size <= 120 * 1024,
      `Retrato ${file} supera 120 KB (${Math.round(stat.size / 1024)} KB); optimizar para velocidad móvil`
    );
  }
});

runTest('plugin SEO/GEO genera todos los artefactos en public/ y dist/ + OG/iOS/JSON-LD sincronizados en dist/index.html', () => {
  const expectedFiles = [
    'robots.txt',
    'sitemap.xml',
    'manifest.json',
    'llms.txt',
    'og-banner.png',
    'apple-touch-icon.png',
    'favicon.ico',
    path.join('.well-known', 'security.txt'),
  ];

  for (const dir of ['public', 'dist']) {
    const absDir = path.join(FRONT_ROOT, dir);
    if (!fs.existsSync(absDir)) continue;
    for (const rel of expectedFiles) {
      const target = path.join(absDir, rel);
      assert.equal(fs.existsSync(target), true, `Falta archivo SEO/marca: ${dir}/${rel}`);
      assert.ok(fs.statSync(target).size > 20);
    }
  }

  const distHtmlPath = path.join(FRONT_ROOT, 'dist', 'index.html');
  if (fs.existsSync(distHtmlPath)) {
    const distHtml = fs.readFileSync(distHtmlPath, 'utf8');
    assert.match(distHtml, new RegExp(`rel="canonical" href="${SITE_URL}/"`));
    assert.match(distHtml, new RegExp(`property="og:url" content="${SITE_URL}/"`));
    assert.match(distHtml, new RegExp(`property="og:image" content="${SITE_URL}/og-banner\\.png"`));
    assert.match(distHtml, new RegExp(`property="og:image:secure_url" content="${SITE_URL}/og-banner\\.png"`));
    assert.match(distHtml, new RegExp(`name="twitter:image" content="${SITE_URL}/og-banner\\.png"`));
    assert.match(distHtml, /rel="apple-touch-icon" sizes="180x180" href="\/apple-touch-icon\.png"/);
    assert.match(distHtml, /"AccountingService"/);
    assert.match(distHtml, /"FAQPage"/);
    assert.match(distHtml, /"San Luis 309"/);
  }
});

runTest('3 pestañas de servicios, CSP connect-src para Google Apps Script, .env.example y script Excel/Sheets', () => {
  assert.deepEqual(
    SERVICE_CATEGORY_TABS.map((t) => t.id),
    ['monotributistas', 'empresas', 'tramites']
  );

  const vercelJson = JSON.parse(
    fs.readFileSync(path.join(FRONT_ROOT, 'vercel.json'), 'utf8')
  );
  const cspHeader = vercelJson.headers
    .flatMap((h) => h.headers)
    .find((h) => h.key === 'Content-Security-Policy');
  assert.ok(cspHeader, 'Falta Content-Security-Policy en vercel.json');
  assert.match(
    cspHeader.value,
    /connect-src 'self' https:\/\/script\.google\.com https:\/\/script\.googleusercontent\.com/
  );
  assert.ok(
    Array.isArray(vercelJson.rewrites) &&
      vercelJson.rewrites.some((r) => r.source === '/(.*)' && r.destination === '/index.html'),
    'vercel.json debe reescribir rutas SPA a /index.html para evitar 404 al recargar'
  );

  const gsPath = path.join(FRONT_ROOT, 'scripts', 'googleAppsScriptLeads.gs');
  assert.equal(fs.existsSync(gsPath), true, 'Falta scripts/googleAppsScriptLeads.gs');
  const gsContent = fs.readFileSync(gsPath, 'utf8');
  assert.match(gsContent, /Estado Pago/);
  assert.match(gsContent, /Canal Preferido/);

  const envExample = fs.readFileSync(path.join(FRONT_ROOT, '.env.example'), 'utf8');
  assert.match(envExample, /VITE_LEADS_WEBHOOK_URL/);
});

console.log(`✔ seo.test.mjs OK (${passed} pruebas pasadas)`);
