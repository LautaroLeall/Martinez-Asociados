// seoAutoPlugin.mjs — Plugin Vite que genera artefactos SEO/GEO de Tucumán y sincroniza JSON-LD en build
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SEO_META,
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

export function martinezAutoSeoPlugin() {
  return {
    name: 'martinez-auto-seo',

    buildStart() {
      // Garantiza que dev server, preview y tests encuentren los artefactos SEO actualizados en public/
      writeSeoArtifactsTo(PUBLIC_DIR);
    },

    transformIndexHtml(html) {
      const jsonLd = JSON.stringify(buildStructuredData(SITE_URL), null, 2);
      const scriptTag = `<script type="application/ld+json">\n${jsonLd}\n  </script>`;
      const keywordsContent = SEO_META.keywords.join(', ');

      let updated = html;

      // Sincroniza el bloque JSON-LD completo (AccountingService + WebSite + FAQPage)
      if (/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i.test(updated)) {
        updated = updated.replace(
          /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
          () => scriptTag
        );
      }

      // Sincroniza meta keywords desde seoConfig.js
      if (/<meta\s+name="keywords"[^>]*>/i.test(updated)) {
        updated = updated.replace(
          /<meta\s+name="keywords"[^>]*>/i,
          `<meta name="keywords" content="${keywordsContent}" />`
        );
      }

      return updated;
    },

    closeBundle() {
      // Refuerza la presencia exacta de todos los archivos SEO/GEO en dist/
      writeSeoArtifactsTo(DIST_DIR);
    },
  };
}
