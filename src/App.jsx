// App.jsx — Orquestador de 4 vistas limpias, blindado ante recargas (F5) y paths en Vercel
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICE_AREAS } from '@/data/studioConfig';
import { VALID_VIEWS, resolveViewFromLocation } from '@/lib/navigation';
import { EASE_EXECUTIVE } from '@/lib/motion';
import { AmbientGridBackground } from '@/components/ui/AmbientGridBackground';
import { ViewportGuard } from '@/components/layout/ViewportGuard';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { HeroSection } from '@/features/hero/HeroSection';
import { TeamSection } from '@/features/team/TeamSection';
import { FaqSection } from '@/features/faq/FaqSection';
import { ServicesBentoSection } from '@/features/services/ServicesBentoSection';
import { ThermometerSection } from '@/features/thermometer/ThermometerSection';
import { ContactAndLocationSection } from '@/features/contact/ContactAndLocationSection';

const VALID_VIEW_SET = new Set(VALID_VIEWS);

function resolveBrowserRoute() {
  if (typeof window === 'undefined') {
    return { view: 'inicio', anchorId: null, needsNormalize: false };
  }
  return resolveViewFromLocation({
    pathname: window.location.pathname,
    hash: window.location.hash,
  });
}

export default function App() {
  const [initialRoute] = useState(resolveBrowserRoute);
  const [activeView, setActiveView] = useState(initialRoute.view);
  const [pendingAnchorId, setPendingAnchorId] = useState(initialRoute.anchorId);
  const [serviceTabId, setServiceTabId] = useState('monotributistas');
  const [isScrolled, setIsScrolled] = useState(false);

  const [selectedArea, setSelectedArea] = useState(SERVICE_AREAS[0]);
  const [prefillReason, setPrefillReason] = useState('');
  const [diagnosticContext, setDiagnosticContext] = useState('');
  const [contactHighlightToken, setContactHighlightToken] = useState(0);

  // Normaliza URL inicial si se ingresó por path (/servicios, /contacto) o ruta obsoleta (#vencimientos)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (initialRoute.needsNormalize) {
      const targetHash = initialRoute.anchorId
        ? `#${initialRoute.anchorId}`
        : `#${initialRoute.view}`;
      window.history.replaceState(null, '', `/${targetHash}`);
    }
  }, [initialRoute]);

  // Ejecuta scroll suave a #equipo o #faq cuando se ingresa por compatibilidad hacia atrás
  useEffect(() => {
    if (!pendingAnchorId || activeView !== 'inicio' || typeof document === 'undefined') {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(pendingAnchorId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingAnchorId(null);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [activeView, pendingAnchorId]);

  // Compacta Navbar al scrollear (68px -> 60px)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sincroniza botón Atrás/Adelante y cambios de hash sin romper ni quedar en blanco
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const syncFromLocation = () => {
      const resolved = resolveBrowserRoute();
      setActiveView(resolved.view);
      setPendingAnchorId(resolved.anchorId);
      if (resolved.needsNormalize) {
        const targetHash = resolved.anchorId ? `#${resolved.anchorId}` : `#${resolved.view}`;
        window.history.replaceState(null, '', `/${targetHash}`);
      }
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const navigateToView = useCallback((viewId) => {
    const safeId = VALID_VIEW_SET.has(viewId) ? viewId : 'inicio';
    setPendingAnchorId(null);
    setActiveView(safeId);

    if (typeof window !== 'undefined') {
      const targetUrl = `/#${safeId}`;
      if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenServiceTab = useCallback(
    (tabId) => {
      setServiceTabId(tabId);
      navigateToView('servicios');
    },
    [navigateToView]
  );

  const handleGoToContact = useCallback(
    ({ area, reason, context } = {}) => {
      if (area && SERVICE_AREAS.includes(area)) {
        setSelectedArea(area);
      }
      if (typeof reason === 'string') {
        setPrefillReason(reason);
      }
      if (typeof context === 'string') {
        setDiagnosticContext(context);
      }
      setContactHighlightToken((prev) => prev + 1);
      navigateToView('contacto');
    },
    [navigateToView]
  );

  return (
    <div className="relative min-h-[100dvh] flex flex-col bg-surface-canvas text-text-primary">
      <AmbientGridBackground />
      <ViewportGuard />

      <div className="relative z-10 flex flex-col min-h-[100dvh]">
        <Navbar
          activeView={activeView}
          isScrolled={isScrolled}
          onNavigateView={navigateToView}
        />

        <main className="flex-1 pt-[68px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
            >
              {activeView === 'inicio' && (
                <>
                  <HeroSection
                    onStartDiagnostic={() => navigateToView('termometro')}
                    onGoToContact={() => handleGoToContact()}
                    onOpenServiceTab={handleOpenServiceTab}
                  />
                  <TeamSection
                    onConsultMember={(area, memberContext) =>
                      handleGoToContact({ area, reason: memberContext })
                    }
                  />
                  <FaqSection onGoToContact={() => handleGoToContact()} />
                </>
              )}

              {activeView === 'servicios' && (
                <ServicesBentoSection
                  activeTabId={serviceTabId}
                  onChangeTab={setServiceTabId}
                  onConsultService={(area, topic) =>
                    handleGoToContact({ area, reason: topic })
                  }
                  onStartDiagnostic={() => navigateToView('termometro')}
                />
              )}

              {activeView === 'termometro' && (
                <ThermometerSection
                  onApplyDiagnosticToContact={(area, reason, summary) =>
                    handleGoToContact({ area, reason, context: summary })
                  }
                />
              )}

              {activeView === 'contacto' && (
                <ContactAndLocationSection
                  preselectedArea={selectedArea}
                  prefillReason={prefillReason}
                  diagnosticContext={diagnosticContext}
                  highlightToken={contactHighlightToken}
                  onAreaChange={setSelectedArea}
                  onClearContext={() => setDiagnosticContext('')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>

      <FloatingWhatsApp
        hidden={activeView === 'contacto'}
        onGoToContactForm={() => handleGoToContact()}
      />
    </div>
  );
}
