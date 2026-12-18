// navigation.js — Resolución pura y blindada de vistas/hashes/paths para recargas (F5) y Vercel

export const VALID_VIEWS = ['inicio', 'servicios', 'termometro', 'contacto'];

const VALID_VIEW_SET = new Set(VALID_VIEWS);

// Anclas que viven dentro de Inicio (compatibilidad hacia atrás si alguien entra por #equipo o #faq)
const INICIO_ANCHORS = new Set(['equipo', 'faq']);

/**
 * Resuelve la vista activa y un posible ancla interna a partir de pathname y hash.
 * - Soporta hashes (#inicio, #servicios, #termometro, #contacto) con o sin query/sub-parámetros.
 * - Soporta paths directos en Vercel (/servicios, /contacto, /termometro, /inicio).
 * - Compatibilidad hacia atrás: #equipo y #faq -> vista 'inicio' + scrollToAnchor.
 * - #vencimientos o cualquier ruta desconocida -> redirige limpiamente a 'inicio' (needsNormalize = true).
 */
export function resolveViewFromLocation({ pathname = '/', hash = '' } = {}) {
  const cleanHash = String(hash ?? '')
    .replace(/^#\/?/, '')
    .split(/[?&/]/)[0]
    .trim()
    .toLowerCase();

  const cleanPath = String(pathname ?? '/')
    .replace(/^\/+|\/+$/g, '')
    .split('/')[0]
    .trim()
    .toLowerCase();

  if (cleanHash) {
    if (VALID_VIEW_SET.has(cleanHash)) {
      return {
        view: cleanHash,
        anchorId: null,
        needsNormalize: cleanPath !== '',
      };
    }

    if (INICIO_ANCHORS.has(cleanHash)) {
      return {
        view: 'inicio',
        anchorId: cleanHash,
        needsNormalize: cleanPath !== '',
      };
    }

    // Rutas obsoletas (#vencimientos, #etapas) o desconocidas -> inicio limpio
    return {
      view: 'inicio',
      anchorId: null,
      needsNormalize: true,
    };
  }

  if (cleanPath) {
    if (VALID_VIEW_SET.has(cleanPath)) {
      return {
        view: cleanPath,
        anchorId: null,
        needsNormalize: true,
      };
    }

    if (INICIO_ANCHORS.has(cleanPath)) {
      return {
        view: 'inicio',
        anchorId: cleanPath,
        needsNormalize: true,
      };
    }

    return {
      view: 'inicio',
      anchorId: null,
      needsNormalize: true,
    };
  }

  return {
    view: 'inicio',
    anchorId: null,
    needsNormalize: false,
  };
}
