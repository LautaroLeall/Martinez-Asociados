// seoAutoPlugin.mjs — Plugin Vite que genera artefactos SEO/GEO de Tucumán y sincroniza URLs/OG/JSON-LD en build
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SEO_IMAGES,
  SEO_META,
  SITE_HOSTNAME,
  SITE_URL,
  buildLlmsTxt,
  buildManifestJson,
  buildRobotsTxt,
  buildSecurityTxt,
  buildSitemapXml,
  buildStructuredData,
} from '../src/lib/seoConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');

function writeIfChanged(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  if (fs.existsSync(filePath)) {
    const current = fs.readFileSync(filePath, 'utf8');
    if (current === content) return;
  }
  fs.writeFileSync(filePath, content, 'utf8');
}

function escapeAttr(value = '') {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildArtifactMap() {
  return {
    'robots.txt': buildRobotsTxt(SITE_URL),
    'sitemap.xml': buildSitemapXml(SITE_URL),
    'manifest.json': buildManifestJson(),
    'llms.txt': buildLlmsTxt(SITE_URL),
    '.well-known/security.txt': buildSecurityTxt(SITE_URL),
  };
}

function writeSeoArtifactsTo(targetDir) {
  if (!fs.existsSync(targetDir)) return;
  const files = buildArtifactMap();
  for (const [relativePath, content] of Object.entries(files)) {
    writeIfChanged(path.join(targetDir, relativePath), content);
  }
}

function syncTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, () => replacement) : html;
}

export function martinezAutoSeoPlugin() {
  return {
    name: 'martinez-auto-seo',

    buildStart() {
      // Garantiza que dev server, preview y tests encuentren los artefactos SEO actualizados en public/
      writeSeoArtifactsTo(PUBLIC_DIR);
    },

    transformIndexHtml(html) {
      const canonicalUrl = `${SITE_URL}/`;
      const ogImageUrl = `${SITE_URL}${SEO_IMAGES.ogBanner}`;
      const jsonLd = JSON.stringify(buildStructuredData(SITE_URL), null, 2);
      const scriptTag = `<script type="application/ld+json">\n${jsonLd}\n  </script>`;
      const keywordsContent = escapeAttr(SEO_META.keywords.join(', '));

      let updated = html;

      // Sincroniza JSON-LD completo (AccountingService + WebSite + FAQPage)
      updated = syncTag(
        updated,
        /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        scriptTag
      );

      // Sincroniza canonical y alternates (permite cambiar dominio solo con VITE_APP_URL)
      updated = syncTag(
        updated,
        /<link\s+rel="canonical"[^>]*>/i,
        `<link rel="canonical" href="${canonicalUrl}" />`
      );
      updated = syncTag(
        updated,
        /<link\s+rel="alternate"\s+hreflang="es-AR"[^>]*>/i,
        `<link rel="alternate" hreflang="es-AR" href="${canonicalUrl}" />`
      );
      updated = syncTag(
        updated,
        /<link\s+rel="alternate"\s+hreflang="es"[^>]*>/i,
        `<link rel="alternate" hreflang="es" href="${canonicalUrl}" />`
      );
      updated = syncTag(
        updated,
        /<link\s+rel="alternate"\s+hreflang="x-default"[^>]*>/i,
        `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
      );
      updated = syncTag(
        updated,
        /<link\s+rel="image_src"[^>]*>/i,
        `<link rel="image_src" href="${ogImageUrl}" />`
      );

      // Sincroniza keywords, Open Graph y Twitter URLs/imágenes
      updated = syncTag(
        updated,
        /<meta\s+name="keywords"[^>]*>/i,
        `<meta name="keywords" content="${keywordsContent}" />`
      );
      updated = syncTag(
        updated,
        /<meta\s+property="og:url"[^>]*>/i,
        `<meta property="og:url" content="${canonicalUrl}" />`
      );
      updated = syncTag(
        updated,
        /<meta\s+property="og:image"[^>]*>/i,
        `<meta property="og:image" content="${ogImageUrl}" />`
      );
      updated = syncTag(
        updated,
        /<meta\s+property="og:image:secure_url"[^>]*>/i,
        `<meta property="og:image:secure_url" content="${ogImageUrl}" />`
      );
      updated = syncTag(
        updated,
        /<meta\s+name="twitter:domain"[^>]*>/i,
        `<meta name="twitter:domain" content="${SITE_HOSTNAME}" />`
      );
      updated = syncTag(
        updated,
        /<meta\s+name="twitter:url"[^>]*>/i,
        `<meta name="twitter:url" content="${canonicalUrl}" />`
      );
      updated = syncTag(
        updated,
        /<meta\s+name="twitter:image"[^>]*>/i,
        `<meta name="twitter:image" content="${ogImageUrl}" />`
      );

      return updated;
    },

    closeBundle() {
      // Refuerza la presencia exacta de todos los archivos SEO/GEO en dist/
      writeSeoArtifactsTo(DIST_DIR);
    },
  };
}
