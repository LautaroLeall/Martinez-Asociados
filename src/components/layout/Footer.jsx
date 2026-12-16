// Footer.jsx — Cierre institucional sobrio en #073539 con datos verificados de San Luis 309
import { Clock, ExternalLink, Instagram, MapPin } from 'lucide-react';
import { NAV_LINKS, STUDIO_INFO } from '@/data/studioConfig';
import { buildWhatsAppUrl, getGoogleMapsUrl, getInstagramUrl } from '@/lib/contact';
import { BrandMark } from '@/components/ui/BrandMark';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export function Footer({ onNavigateSection }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-section text-on-dark-section border-t border-secondary/25 pt-12 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          {/* Identidad institucional */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <BrandMark size="sm" variant="inverted" />
              <div className="min-w-0">
                <p className="font-serif text-lg font-semibold leading-tight text-on-dark-section">
                  {STUDIO_INFO.shortName}
                </p>
                <p className="text-xs uppercase tracking-[0.08em] text-accent-gold font-semibold">
                  {STUDIO_INFO.subtitle}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-on-dark-section/80 max-w-md">
              Asesoramiento contable, impositivo, auditoría, diseño de procesos y recursos humanos
              para emprendedores, comercios y PyMEs en Tucumán y el NOA.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent-gold">
              Secciones
            </p>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigateSection?.(item.id);
                    }}
                    className="text-on-dark-section/80 hover:text-accent-gold transition-colors duration-150 inline-flex items-center min-h-[32px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Oficina y contacto directo */}
          <div className="md:col-span-4 space-y-3 text-sm text-on-dark-section/85">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent-gold">
              Oficina y Contacto
            </p>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-accent-gold shrink-0 mt-1" aria-hidden="true" />
              <a
                href={getGoogleMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-gold transition-colors duration-150"
              >
                {STUDIO_INFO.streetAddress} ({STUDIO_INFO.crossStreets}), {STUDIO_INFO.city}
              </a>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-accent-gold shrink-0 mt-1" aria-hidden="true" />
              <span className="tabular-nums text-on-dark-section/80">
                {STUDIO_INFO.hoursLabel}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <WhatsAppIcon className="w-4 h-4 text-accent-gold shrink-0" />
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-on-dark-section hover:text-accent-gold transition-colors duration-150 tabular-nums inline-flex items-center gap-1.5"
              >
                <span>{STUDIO_INFO.whatsappDisplay}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-accent-gold shrink-0" aria-hidden="true" />
              <a
                href={getInstagramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-dark-section/85 hover:text-accent-gold transition-colors duration-150"
              >
                {STUDIO_INFO.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-on-dark-section/70">
          <p className="tabular-nums">
            © {currentYear} {STUDIO_INFO.name}. Todos los derechos reservados.
          </p>
          <p>
            {STUDIO_INFO.city} · {STUDIO_INFO.province}, Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}
