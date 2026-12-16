# Martínez & Asociados — Plataforma Web Corporativa (`Frontend/`)

Plataforma institucional interactiva de **Martínez & Asociados — Asesores Contables** (**San Luis 309**, entre Crisóstomo Álvarez y San Lorenzo, San Miguel de Tucumán, Tucumán, Argentina).

Construida 100% custom en **JavaScript ESM (`.js` / `.jsx`) + React 19 + Vite 6 + Tailwind CSS v3 + Lucide React + Framer Motion**, con diseño editorial sobrio (regla `60-30-10`, tipografía `Lora` + `Plus Jakarta Sans` + `tabular-nums`), blindaje móvil (`360px` / iOS / Android) y generación automática de SEO/GEO local para Tucumán.

---

## Alcance funcional incluido

- **Portada institucional (`#inicio`) a pantalla completa (`100dvh`)**: propuesta de valor, métricas (`5 Áreas`, `100% PyME`, `Híbrida`), sello geométrico 3D (`HeroEmblem3D`) y tarjeta interactiva **Vista Rápida de Gestión** con 3 pestañas (_Impuestos al día_, _Estados Contables_, _Equipo y RR.HH._), selector de foco e inclinación 3D exclusiva en pantallas grandes (`>= 1024px`).
- **Selector por Etapa de Negocio (`#etapas`)**: _Emprendedor / Independiente_, _Comercio / PyME_ y _Empresa Consolidada_ con problemas habituales, entregables concretos y precarga automática hacia el formulario de contacto.
- **Ecosistema de 5 Áreas (`#servicios`)**: Bento Grid asimétrico (`2+3`) + `ServiceDetailDrawer` accesible (focus trap, bloqueo real de scroll, `Escape`, 5 chips visibles sin recorte en móvil, metodología en 3 pasos, requisitos y especialista con foto real `object-top`).
- **Diagnóstico PyME Interactivo y Ramificado (`#termometro`)**: cuestionario condicional con 3 ramas dinámicas (`Rama Fiscal ARCA / DGR`, `Rama Equipo y Procesos`, `Rama Balances y Costos`), validaciones reales (multi-selección, nombre y teléfono `(381)`), puntaje `0–100`, puntos críticos detectados, plan de acción en 3 fases, derivación a **CPN Nicolás Martínez** o **Lic. Sebastián Martínez** y enlace directo a WhatsApp (`+54 9 3815 86-5561`).
- **Equipo Multidisciplinario (`#equipo`)**: los 7 integrantes filtrables por área con los 6 retratos reales en `public/images/team/` (`object-cover object-top`), monograma editorial `RP` para Rocío Paz (sin fotos inventadas) y `TeamMemberDrawer` con `shortName` explícito.
- **Centro de Recursos y FAQ (`#vencimientos`)**: vencimientos clave de Tucumán (_ARCA/AFIP_, _DGR Tucumán_, _TEM / F.931_), checklist mensual interactivo descargable en `.txt`, drawer de configuración de alertas por WhatsApp y preguntas frecuentes en acordeón.
- **Formulario Inteligente `(381)` y Mapa San Luis 309 (`#contacto`)**: motivos/consultas adaptativos según el área elegida, máscara telefónica `(381)`, validación en tiempo real (`touched` + `role="alert"`), vista previa en vivo para WhatsApp (`https://wa.me/5493815865561?text=...`), tarjeta de ubicación con mapa corregido de **San Luis 309** (entre Crisóstomo Álvarez y San Lorenzo) y enlace directo a Google Maps.
- **SEO/GEO Local Automatizado**: `scripts/seoAutoPlugin.mjs` apunta actualmente a `https://martinez-asociadoss.vercel.app/` (y permite migrar al dominio definitivo solo configurando `VITE_APP_URL` en Vercel), genera `robots.txt`, `sitemap.xml` (con `image:image`), `manifest.json` (con íconos PWA `192`/`512`/`maskable`), `llms.txt`, `.well-known/security.txt`, sincroniza `og:image` / `twitter:image` (`og-banner.png`, `1200x630`, `~73 KB` para vista previa instantánea en WhatsApp) y `JSON-LD` (`AccountingService`, `WebSite`, `FAQPage`, `PostalAddress`, `GeoCoordinates`) en cada build.

---

## Estructura de carpetas (`Frontend/`)

```text
Frontend/
├── index.html                  # Meta SEO/GEO Tucumán, canonical, preload fuentes CSP-strict
├── package.json                # Scripts dev, build, preview, test y verify
├── vite.config.js              # Alias @ -> /src, manualChunks y martinezAutoSeoPlugin
├── tailwind.config.js          # Tokens institucionales (#0D5257, #073539, #5B9296, #F6F8F7, #C59B47)
├── postcss.config.js
├── vercel.json                 # Headers de seguridad (CSP, HSTS, Permissions-Policy) y cache
├── public/
│   ├── favicon.svg             # Isotipo "X" en #0D5257 + #C59B47
│   ├── favicon.ico             # ICO multi-resolución (16, 32 y 48 px)
│   ├── favicon-16x16.png       # Favicon PNG 16x16
│   ├── favicon-32x32.png       # Favicon PNG 32x32
│   ├── apple-touch-icon.png    # Ícono opaco 180x180 para iOS Home Screen y Safari
│   ├── icon-192.png            # Ícono PWA 192x192
│   ├── icon-512.png            # Ícono PWA 512x512 y logo Schema.org
│   ├── icon-maskable-512.png   # Ícono adaptable Android (maskable)
│   ├── og-banner.png           # Tarjeta de compartir 1200x630 (< 80 KB) para WhatsApp/OG/X
│   ├── images/team/            # 6 retratos reales optimizados (512x512, ~35-43 KB c/u)
│   └── (generados por build: robots.txt, sitemap.xml, manifest.json, llms.txt, .well-known/security.txt)
├── scripts/
│   └── seoAutoPlugin.mjs       # Plugin Vite SEO/GEO automático
├── tests/
│   ├── validators.test.mjs     # Máscara 381, validadores, temas por área, WhatsApp, fotos reales
│   ├── thermometer.test.mjs    # Ramificación condicional, validaciones, hallazgos y plan en 3 pasos
│   ├── seo.test.mjs            # Metadatos, GEO AR-T, JSON-LD y artefactos en public/ y dist/
│   └── hygiene.test.mjs        # <= 500 líneas, UTF-8, rel="noopener", .gitignore, 1 <h1>, object-top, móvil
└── src/
    ├── main.jsx                # Carga CSP-strict de fuentes, ErrorBoundary y MotionConfig
    ├── App.jsx                 # Orquestador de las 7 secciones y estado compartido hacia #contacto
    ├── styles/index.css        # Tokens CSS, scrollbar institucional, anti-zoom 16px y reduced-motion
    ├── data/                   # Catálogos puros sin React (studioConfig, hero, stages, services, thermometer, team, resources, contactTopics)
    ├── lib/                    # Lógica pura testeable en Node (validators, contact, thermometerLogic, seoConfig, storage, motion)
    ├── hooks/                  # useScrollSpy, useFocusTrap, useThermometer, useContactForm, useCopyFeedback
    ├── components/
    │   ├── ui/                 # BrandMark, Button, Drawer, Field, Alert, SectionHeader, ScrollReveal, InteractiveTilt3D, AmbientGridBackground, ErrorBoundary
    │   └── layout/             # Navbar, Footer, FloatingWhatsApp, ViewportGuard
    └── features/               # hero/, stages/, services/, thermometer/, team/, resources/, contact/
```

---

## Requisitos y comandos

- **Node.js `>= 20`** y **npm `>= 10`**.

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo local (http://localhost:5173)
npm run dev

# 3. Build de producción (genera dist/ y artefactos SEO/GEO)
npm run build

# 4. Previsualizar el build de producción (http://localhost:4173)
npm run preview

# 5. Ejecutar las 4 suites de tests nativos en Node
npm test

# 6. Verificación completa previa a commit/deploy (build + 4 suites)
npm run verify
```

---

## Verificación paso a paso (Pasos 1 a 7)

| Paso                                           | Qué valida                                                                                                                                                                   | Cómo verificarlo                                                                                                |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Paso 1 — Scaffold y Design System**          | Vite + Tailwind v3, tokens `60-30-10`, blindaje móvil (`100dvh`, `overflow-x: clip`, `16px` móvil) y retratos reales en `public/images/team/`.                               | `npm run build` sin errores y `hygiene.test.mjs` en verde.                                                      |
| **Paso 2 — Datos puros, `lib/` y tests**       | Máscara `(381)`, WhatsApp `+54 9 3815 86-5561`, `shortName` explícito en el equipo, `photo: null` en Rocío Paz y `seoConfig.js`.                                             | `node tests/validators.test.mjs`                                                                                |
| **Paso 3 — Primitivas UI y Layout**            | `Navbar` sticky (`68px -> 60px`), `Drawer` con portal + focus trap + bloqueo real de scroll, `Footer` y `FloatingWhatsApp` auto-ocultable.                                   | Abrir/cerrar cualquier Drawer con mouse y `Escape`; el fondo no scrollea y _"Consultar"_ se oculta.             |
| **Paso 4 — Hero, Etapas y Servicios**          | Hero `100dvh` al `100%` de zoom, inclinación 3D solo en `>= 1024px`, tabs con flechas y `ServiceDetailDrawer` con 5 chips visibles en `360px`.                               | Navegar pestañas con `ArrowLeft`/`ArrowRight` y abrir _"Ver detalle"_ en `360px` y `1440px`.                    |
| **Paso 5 — Diagnóstico Ramificado y Equipo**   | Ramas condicionales dinámicas, validaciones reales, plan de acción en 3 fases, derivación Nicolás/Sebastián y filtro deslizante de los 7 integrantes.                        | `node tests/thermometer.test.mjs` + probar 2 caminos distintos en `#termometro`.                                |
| **Paso 6 — Recursos, Contacto `(381)` y Mapa** | Vencimientos filtrables, checklist `.txt`, alertas por WhatsApp, FAQ, formulario adaptativo por área y mapa real de **San Luis 309** entre Crisóstomo Álvarez y San Lorenzo. | Descargar `.txt`, cambiar áreas en `#contacto` y verificar la vista previa en vivo hacia `wa.me/5493815865561`. |
| **Paso 7 — SEO/GEO y Auditoría Final**         | `seoAutoPlugin.mjs` genera `robots.txt`, `sitemap.xml`, `manifest.json`, `llms.txt`, `.well-known/security.txt` y JSON-LD sincronizado en `dist/index.html`.                 | `npm run verify` (`build && test`) en verde al 100%.                                                            |

---

## Checklist de revisión visual, responsiva y de recarga

- **`360px` (móvil angosto):** cero scroll horizontal (`document.documentElement.scrollWidth <= window.innerWidth`), inputs sin auto-zoom en iOS (`16px`), los 5 chips del drawer de servicios sin recorte y botón flotante oculto al abrir cualquier drawer.
- **`768px` (tablet):** grillas limpias sin textos encimados e inclinación 3D desactivada (`< 1024px`).
- **`1440px` (desktop al `100%` de zoom):** Hero completo en la primera pantalla, inclinación 3D suave en _Vista Rápida de Gestión_ y scrollbar institucional salvia/petróleo.
- **Retratos e identidad:** 6 fotos reales con `object-cover object-top` sin cabezas recortadas y monograma `RP` sobrio para Rocío Paz.
- **Recarga (`F5` / `Ctrl+R`):** recargar en cualquier sección o tras guardar una alerta/consulta sin errores en consola ni desplazamientos laterales.
- **`prefers-reduced-motion: reduce`:** activar la emulación en DevTools y verificar que las animaciones y el efecto 3D se desactivan manteniendo toda la interacción operativa.

---

## Resolución de problemas frecuentes

- **El puerto `5173` está ocupado:** ejecutá `npx vite --port 5174`.
- **Error de pruebas en Node:** confirmá versión `node -v` (`>= 20`) y ejecutá `npm run verify` desde `Frontend/` (las pruebas de `seo.test.mjs` también verifican los archivos generados por `npm run build` en `dist/`).
- **Migración futura al dominio oficial:** actualmente el sitio apunta por defecto a `https://martinez-asociadoss.vercel.app/`. Cuando contrates el dominio definitivo (ej. `https://martinezyasociados.com.ar`), solo configurá `VITE_APP_URL=https://tu-dominio.com.ar` en **Vercel → Settings → Environment Variables** y redeployá: `seoAutoPlugin.mjs` actualizará automáticamente `canonical`, `og:url`, `og:image`, `twitter:image`, `sitemap.xml`, `robots.txt`, `llms.txt`, `security.txt` y `JSON-LD` sin tocar código.
