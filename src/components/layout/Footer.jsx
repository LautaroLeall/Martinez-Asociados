// Footer.jsx — Cierre institucional minimalista y compacto en #053D43
import { Clock, ExternalLink, Instagram, MapPin } from 'lucide-react';
import { STUDIO_INFO } from '@/data/studioConfig';
import { getGoogleMapsUrl, getInstagramUrl } from '@/lib/contact';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-section text-on-dark-section border-t border-secondary/30 pt-7 pb-20 sm:pb-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {/* Fila principal compacta */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src="/images/brand/logo-horizontal-white.png"
              alt="Martínez & Asociados — Asesores de Negocio"
              width={560}
              height={194}
              loading="lazy"
              decoding="async"
              className="h-8 w-auto object-contain select-none shrink-0"
            />
            <span className="hidden sm:inline-block h-4 w-px bg-white/15" aria-hidden="true" />
            <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              {STUDIO_INFO.subtitle}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-on-dark-section/85">
            <a
              href={getGoogleMapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors duration-150"
            >
              <MapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>
                {STUDIO_INFO.streetAddress}, {STUDIO_INFO.city}
              </span>
              <ExternalLink className="w-3 h-3 opacity-65 shrink-0" aria-hidden="true" />
            </a>

            <span className="inline-flex items-center gap-1.5 tabular-nums text-on-dark-section/75">
              <Clock className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>{STUDIO_INFO.hoursShort}</span>
            </span>

            <a
              href={getInstagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors duration-150"
            >
              <Instagram className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Línea legal minimalista */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11.5px] text-on-dark-section/65">
          <p className="tabular-nums">
            © {currentYear} {STUDIO_INFO.name}.
          </p>
          <p>
            {STUDIO_INFO.city} · {STUDIO_INFO.province}, Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}
