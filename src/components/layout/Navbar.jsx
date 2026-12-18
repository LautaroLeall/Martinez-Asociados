// Navbar.jsx — Barra institucional por pestañas/vistas (68px -> 60px) y menú móvil accesible
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, MapPin, Menu, ShieldCheck, X } from 'lucide-react';
import { CONSULTATION_POLICY, NAV_LINKS, STUDIO_INFO } from '@/data/studioConfig';
import { BrandMark } from '@/components/ui/BrandMark';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { EASE_EXECUTIVE } from '@/lib/motion';

const DESKTOP_MAIN_TABS = NAV_LINKS.filter((item) => item.id !== 'contacto');

export function Navbar({ activeView, isScrolled, onNavigateView }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  const handleLinkClick = (viewId) => {
    setMobileOpen(false);
    onNavigateView(viewId);
  };

  const isContactActive = activeView === 'contacto';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 pt-safe transition-[height,background-color,box-shadow,border-color] duration-200 ease-executive ${isScrolled || mobileOpen
          ? 'h-[60px] bg-surface/95 backdrop-blur-md border-b border-border-subtle shadow-navbar'
          : 'h-[68px] bg-surface-canvas/95 backdrop-blur-sm border-b border-border-subtle/60'
          }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8">
          <div className="h-full flex items-center justify-between gap-4">
            <a
              href="#inicio"
              onClick={(event) => {
                event.preventDefault();
                handleLinkClick('inicio');
              }}
              className="inline-flex items-center gap-2.5 min-w-0 shrink-0 rounded-lg group"
            >
              <BrandMark size="sm" />
              <span className="font-serif text-[15.5px] sm:text-base font-semibold tracking-tight text-text-primary group-hover:text-primary transition-colors duration-150 truncate">
                {STUDIO_INFO.shortName}
              </span>
            </a>

            <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-5">
              {DESKTOP_MAIN_TABS.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`relative py-2 text-[13px] whitespace-nowrap shrink-0 transition-colors duration-150 ease-executive ${isActive
                      ? 'text-primary font-semibold'
                      : 'text-text-secondary font-medium hover:text-primary'
                      }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.22, ease: EASE_EXECUTIVE }}
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-0.5 rounded-full bg-primary"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                as="a"
                href="#contacto"
                size="sm"
                variant={isContactActive ? 'primary' : 'primary'}
                aria-current={isContactActive ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  handleLinkClick('contacto');
                }}
                className={`hidden sm:inline-flex ${isContactActive ? 'ring-2 ring-accent/70' : ''}`}
              >
                <span>Consulta / Contacto</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-btn bg-surface border border-border-subtle text-text-primary hover:border-primary hover:text-primary transition-colors duration-150"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        eyebrow="Menú Principal"
        title={STUDIO_INFO.shortName}
        subtitle={`${STUDIO_INFO.subtitle} · ${STUDIO_INFO.city}`}
        widthClass="max-w-[380px]"
        footer={
          <Button
            as="a"
            href="#contacto"
            variant="primary"
            fullWidth
            onClick={(event) => {
              event.preventDefault();
              handleLinkClick('contacto');
            }}
          >
            <span>Agendar Consulta ({CONSULTATION_POLICY.feeDisplay})</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Button>
        }
      >
        <div className="space-y-6">
          <nav
            aria-label="Menú móvil"
            className="divide-y divide-border-subtle border-y border-border-subtle"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`min-h-[52px] py-3 px-1 flex items-center justify-between gap-3 transition-colors duration-150 ${isActive ? 'text-primary' : 'text-text-primary hover:text-primary'
                    }`}
                >
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold leading-snug">
                      {item.label}
                    </span>
                    <span className="block text-xs text-text-secondary mt-0.5 leading-snug">
                      {item.hint}
                    </span>
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-primary' : 'text-text-muted'}`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="space-y-2.5 text-sm text-text-secondary">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {STUDIO_INFO.streetAddress}, {STUDIO_INFO.city}
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span className="tabular-nums">{STUDIO_INFO.hoursShort}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5 leading-snug">
                <p>
                  Consulta profesional:{' '}
                  <strong className="text-text-primary">{CONSULTATION_POLICY.feeDisplay}</strong>
                </p>
                <p>Respuesta en {CONSULTATION_POLICY.responseWindow}</p>
              </div>
            </div>
          </div>
        </div>
      </Drawer>
    </>
  );
}
