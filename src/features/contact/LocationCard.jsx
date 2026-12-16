// LocationCard.jsx — Tarjeta oscura de ubicación con mapa corregido de San Luis 309 (SMT)
import { AtSign, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { STUDIO_INFO } from '@/data/studioConfig';
import { buildWhatsAppUrl, getGoogleMapsUrl, getInstagramUrl } from '@/lib/contact';
import { Button } from '@/components/ui/Button';

export function LocationCard() {
  return (
    <aside className="bg-dark-section text-on-dark-section rounded-panel p-5 sm:p-6 shadow-card-hover flex flex-col gap-5 lg:sticky lg:top-20">
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-accent-gold">
          Oficinas en Tucumán
        </p>
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-on-dark-section leading-snug">
          {STUDIO_INFO.streetAddress}, {STUDIO_INFO.city}
        </h3>
        <p className="text-sm leading-relaxed text-on-dark-section/80">
          Atención presencial con turno previo ({STUDIO_INFO.crossStreets}) y asesoramiento digital
          para todo el NOA.
        </p>
      </div>

      {/* Mapa vectorial estilizado con nomenclatura real de San Miguel de Tucumán */}
      <div className="rounded-card bg-primary/40 border border-secondary/35 p-3 overflow-hidden">
        <svg
          viewBox="0 0 360 176"
          className="w-full h-40"
          role="img"
          aria-label="Mapa de ubicación de San Luis 309, entre Crisóstomo Álvarez y San Lorenzo, San Miguel de Tucumán"
        >
          <rect width="360" height="176" rx="10" fill="#083B3F" />

          {/* Calles transversales (Este-Oeste): Crisóstomo Álvarez al norte, San Lorenzo al sur */}
          <line
            x1="0"
            y1="44"
            x2="360"
            y2="44"
            stroke="#5B9296"
            strokeWidth="2.2"
            strokeOpacity="0.6"
          />
          <line
            x1="0"
            y1="132"
            x2="360"
            y2="132"
            stroke="#5B9296"
            strokeWidth="2.2"
            strokeOpacity="0.6"
          />

          {/* Calles paralelas (Norte-Sur): Entre Ríos, Calle San Luis (principal), José Colombres */}
          <line
            x1="68"
            y1="0"
            x2="68"
            y2="176"
            stroke="#5B9296"
            strokeWidth="1.4"
            strokeOpacity="0.32"
          />
          <line
            x1="184"
            y1="0"
            x2="184"
            y2="176"
            stroke="#5B9296"
            strokeWidth="2.6"
            strokeOpacity="0.78"
          />
          <line
            x1="304"
            y1="0"
            x2="304"
            y2="176"
            stroke="#5B9296"
            strokeWidth="1.4"
            strokeOpacity="0.32"
          />

          {/* Rótulos reales de calles en SMT */}
          <text
            x="14"
            y="36"
            fill="#CFE8EA"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Crisóstomo Álvarez
          </text>
          <text
            x="14"
            y="148"
            fill="#CFE8EA"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            San Lorenzo
          </text>
          <text
            x="194"
            y="22"
            fill="#F8FAFA"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Calle San Luis
          </text>

          {/* Pin institucional en San Luis 309 */}
          <circle cx="184" cy="88" r="15" fill="#C59B47" fillOpacity="0.22" />
          <circle cx="184" cy="88" r="6.5" fill="#C59B47" />
          <rect
            x="202"
            y="71"
            width="136"
            height="34"
            rx="8"
            fill="#073539"
            stroke="#C59B47"
            strokeWidth="1.2"
          />
          <text
            x="214"
            y="86"
            fill="#F8FAFA"
            fontSize="11"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            San Luis 309
          </text>
          <text
            x="214"
            y="99"
            fill="#CFE8EA"
            fontSize="8.8"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Martínez &amp; Asociados
          </text>
        </svg>
      </div>

      <div className="space-y-3.5 text-sm text-on-dark-section/90">
        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-accent-gold shrink-0 mt-1" aria-hidden="true" />
          <div>
            <p className="font-semibold">Dirección</p>
            <p className="text-on-dark-section/80 text-[13.5px]">
              {STUDIO_INFO.streetAddress} ({STUDIO_INFO.crossStreets}) · {STUDIO_INFO.city}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="w-4 h-4 text-accent-gold shrink-0 mt-1" aria-hidden="true" />
          <div>
            <p className="font-semibold">Horarios de atención</p>
            <p className="text-on-dark-section/80 text-[13.5px] tabular-nums">
              {STUDIO_INFO.hoursLabel}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="w-4 h-4 text-accent-gold shrink-0 mt-1" aria-hidden="true" />
          <div>
            <p className="font-semibold">WhatsApp Oficina</p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-dark-section/85 hover:text-accent-gold underline-offset-4 hover:underline transition-colors tabular-nums text-[13.5px]"
            >
              {STUDIO_INFO.whatsappDisplay}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <AtSign className="w-4 h-4 text-accent-gold shrink-0 mt-1" aria-hidden="true" />
          <div>
            <p className="font-semibold">Instagram Oficial</p>
            <a
              href={getInstagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-dark-section/85 hover:text-accent-gold underline-offset-4 hover:underline transition-colors text-[13.5px]"
            >
              {STUDIO_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      <Button
        as="a"
        href={getGoogleMapsUrl()}
        target="_blank"
        rel="noopener noreferrer"
        variant="gold"
        fullWidth
      >
        <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Cómo llegar en Google Maps</span>
      </Button>
    </aside>
  );
}
