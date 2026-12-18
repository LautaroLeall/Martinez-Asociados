// hygiene.test.mjs — Control automático de higiene: <=500 líneas, UTF-8, enlaces seguros y blindaje móvil
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FRONT_ROOT = fileURLToPath(new URL('..', import.meta.url));
const SRC_DIR = path.join(FRONT_ROOT, 'src');
const TESTS_DIR = path.join(FRONT_ROOT, 'tests');
const SCRIPTS_DIR = path.join(FRONT_ROOT, 'scripts');
const INDEX_HTML = path.join(FRONT_ROOT, 'index.html');

const MAX_LINES_PER_FILE = 500;
const MOJIBAKE_RE =
  /Ã[¡©­³º±¼ÁÉÍÓÚÑ€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]|Â[·¡¿°ªº]|â€|â†|âœ|â˜|ï¸|ðŸ|\uFFFD/;
const AI_STUDIO_NOISE_RE =
  /firebase-applet-config|public\/assets\/aistudio|\/src\/assets\/images\/|@google\/genai/i;

let fail = 0;
let checkedFiles = 0;

function reportError(message) {
  fail++;
  console.log(`  ✘ ${message}`);
}

function checkFile(filePath, { enforceLineLimit = true, checkNoise = true } = {}) {
  checkedFiles++;
  const rel = path.relative(FRONT_ROOT, filePath);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  if (enforceLineLimit && lines.length > MAX_LINES_PER_FILE) {
    reportError(
      `${rel} tiene ${lines.length} líneas (límite máximo permitido: ${MAX_LINES_PER_FILE})`
    );
  }

  // Evitar falsos positivos en la propia regex de MOJIBAKE_RE dentro de hygiene.test.mjs
  const isSelf = path.resolve(filePath) === path.resolve(fileURLToPath(import.meta.url));
  if (!isSelf) {
    lines.forEach((line, index) => {
      if (MOJIBAKE_RE.test(line)) {
        reportError(`Posible mojibake UTF-8 en ${rel}:${index + 1}`);
      }
    });
  }

  if (checkNoise && !isSelf && AI_STUDIO_NOISE_RE.test(content)) {
    reportError(`Referencia residual de AI Studio/demo detectada en ${rel}`);
  }

  if (/\.(jsx|html)$/i.test(filePath)) {
    const blankRe = /<(?:a|Button)\b[\s\S]*?target=["']_blank["'][\s\S]*?>/g;
    let match;
    while ((match = blankRe.exec(content))) {
      if (!/rel=["'][^"']*noopener[^"']*["']/.test(match[0])) {
        reportError(`Enlace target="_blank" sin rel="noopener" en ${rel}`);
      }
    }

    if (/-left-\[9999px\]/.test(content)) {
      reportError(`Coordenada negativa -left-[9999px] en ${rel} (usar sr-only)`);
    }

    if (/href=["']\/admin["']|href=["']\/clientes["']/.test(content)) {
      reportError(`Enlace privado (/admin o /clientes) expuesto en UI pública en ${rel}`);
    }
  }
}

function checkResponsiveGuards() {
  const cssPath = path.join(SRC_DIR, 'styles', 'index.css');
  const css = fs.readFileSync(cssPath, 'utf8');

  if (!css.includes('overflow-x: clip')) {
    reportError('Falta overflow-x: clip en src/styles/index.css');
  }
  if (!css.includes('100dvh')) {
    reportError('Falta min-height: 100dvh en src/styles/index.css');
  }
  if (!css.includes('font-size: 16px')) {
    reportError('Falta blindaje anti-zoom móvil (font-size: 16px) en src/styles/index.css');
  }
  if (!css.includes('prefers-reduced-motion')) {
    reportError('Falta media query prefers-reduced-motion en src/styles/index.css');
  }

  const html = fs.readFileSync(INDEX_HTML, 'utf8');
  if (!html.includes('viewport-fit=cover')) {
    reportError('Falta viewport-fit=cover en index.html');
  }
  if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/i.test(html)) {
    reportError('index.html no debe bloquear el zoom de accesibilidad');
  }
}

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (/\.(js|jsx|mjs|css)$/i.test(entry.name)) {
      checkFile(fullPath);
    }
  }
}

function checkSemanticAndPortraitGuards() {
  const teamPortrait = fs.readFileSync(
    path.join(SRC_DIR, 'features', 'team', 'TeamPortrait.jsx'),
    'utf8'
  );
  if (!teamPortrait.includes('object-top')) {
    reportError('TeamPortrait.jsx debe usar object-top para no recortar rostros');
  }

  const servicesSection = fs.readFileSync(
    path.join(SRC_DIR, 'features', 'services', 'ServicesBentoSection.jsx'),
    'utf8'
  );
  if (!servicesSection.includes('object-top')) {
    reportError('ServicesBentoSection.jsx debe usar object-top en avatares de referentes');
  }

  // Verificar que Hero, FloatingWhatsApp y ThermometerResult no salteen el embudo de pago hacia wa.me directo
  const guardedFunnelFiles = [
    path.join(SRC_DIR, 'features', 'hero', 'HeroSection.jsx'),
    path.join(SRC_DIR, 'components', 'layout', 'FloatingWhatsApp.jsx'),
    path.join(SRC_DIR, 'features', 'thermometer', 'ThermometerResult.jsx'),
  ];
  for (const filePath of guardedFunnelFiles) {
    const text = fs.readFileSync(filePath, 'utf8');
    if (/wa\.me|buildWhatsAppUrl/i.test(text)) {
      reportError(`${path.relative(FRONT_ROOT, filePath)} no debe abrir WhatsApp directo salteando el flujo de pago`);
    }
  }

  // Verificar que no existan restos huérfanos del módulo eliminado de Vencimientos
  const removedResourcesDir = path.join(SRC_DIR, 'features', 'resources');
  if (fs.existsSync(removedResourcesDir)) {
    reportError('src/features/resources/ debía eliminarse al quitar Vencimientos');
  }
  const removedResourcesData = path.join(SRC_DIR, 'data', 'resourcesData.js');
  if (fs.existsSync(removedResourcesData)) {
    reportError('src/data/resourcesData.js debía eliminarse al quitar Vencimientos');
  }

  // Verificar que LocationCard.jsx fue eliminado (Contacto limpio y centrado)
  const removedLocationCard = path.join(SRC_DIR, 'features', 'contact', 'LocationCard.jsx');
  if (fs.existsSync(removedLocationCard)) {
    reportError('src/features/contact/LocationCard.jsx debe mantenerse eliminado');
  }

  // Regla estricta: cero números de teléfono del estudio visibles en componentes .jsx públicos o en <body> de index.html
  const publicPhoneRe = /3815[\s-]*86[\s-]*5561|3815865561|586-5561|whatsappDisplay/i;
  const checkNoPublicPhone = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) checkNoPublicPhone(p);
      else if (/\.jsx$/i.test(entry.name)) {
        const txt = fs.readFileSync(p, 'utf8');
        if (publicPhoneRe.test(txt)) {
          reportError(
            `Teléfono público o whatsappDisplay expuesto en ${path.relative(FRONT_ROOT, p)} (solo permitido en enlace interno wa.me del Paso 3)`
          );
        }
      }
    }
  };
  checkNoPublicPhone(SRC_DIR);

  const indexHtmlContent = fs.readFileSync(INDEX_HTML, 'utf8');
  const bodyMatch = indexHtmlContent.match(/<body[\s\S]*<\/body>/i);
  if (bodyMatch && /3815[\s-]*86[\s-]*5561|3815865561|586-5561/i.test(bodyMatch[0])) {
    reportError('El <body> visible de index.html no debe mostrar números de teléfono del estudio');
  }

  // Asegurar un único <h1> dentro de src/features/
  const featuresDir = path.join(SRC_DIR, 'features');
  let h1Count = 0;
  const countH1 = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) countH1(p);
      else if (/\.jsx$/i.test(entry.name)) {
        const matches = fs.readFileSync(p, 'utf8').match(/<h1\b/g);
        if (matches) h1Count += matches.length;
      }
    }
  };
  if (fs.existsSync(featuresDir)) countH1(featuresDir);
  if (h1Count !== 1) {
    reportError(`Se esperaba exactamente 1 <h1> en src/features/, encontrados: ${h1Count}`);
  }
}

function checkGitignoreAndReadme() {
  const gitignorePath = path.join(FRONT_ROOT, '.gitignore');
  if (!fs.existsSync(gitignorePath)) {
    reportError('Falta Frontend/.gitignore');
  } else {
    const gi = fs.readFileSync(gitignorePath, 'utf8');
    for (const required of ['node_modules/', 'dist/', '.env']) {
      if (!gi.includes(required)) {
        reportError(`.gitignore debe ignorar ${required}`);
      }
    }
    for (const forbidden of ['public/', 'src/', 'tests/', 'scripts/', 'README.md']) {
      const lineRe = new RegExp(`^\\s*${forbidden.replace('.', '\\.')}\\s*$`, 'm');
      if (lineRe.test(gi)) {
        reportError(`.gitignore no debe ignorar ${forbidden}`);
      }
    }
  }

  const readmePath = path.join(FRONT_ROOT, 'README.md');
  if (!fs.existsSync(readmePath) || fs.readFileSync(readmePath, 'utf8').trim().length < 200) {
    reportError('Falta Frontend/README.md completo');
  }
}

console.log('Ejecutando hygiene.test.mjs...');
checkFile(INDEX_HTML, { enforceLineLimit: false, checkNoise: true });
checkResponsiveGuards();
checkSemanticAndPortraitGuards();
checkGitignoreAndReadme();
walk(SRC_DIR);
walk(TESTS_DIR);
walk(SCRIPTS_DIR);

if (fail > 0) {
  console.log(`\n✘ ${fail} problemas de higiene detectados (${checkedFiles} archivos revisados)`);
  process.exit(1);
}

console.log(
  `✔ Higiene Frontend OK (${checkedFiles} archivos revisados, todos <= ${MAX_LINES_PER_FILE} líneas, UTF-8 limpio y blindaje móvil activo)`
);
