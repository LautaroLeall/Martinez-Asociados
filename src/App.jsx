// App.jsx — Orquestador completo de la plataforma pública de Martínez & Asociados
import { useCallback, useState } from 'react';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { AmbientGridBackground } from '@/components/ui/AmbientGridBackground';
import { ViewportGuard } from '@/components/layout/ViewportGuard';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { HeroSection } from '@/features/hero/HeroSection';
import { StageSelectorSection } from '@/features/stages/StageSelectorSection';
import { ServicesBentoSection } from '@/features/services/ServicesBentoSection';
import { ThermometerSection } from '@/features/thermometer/ThermometerSection';
import { TeamSection } from '@/features/team/TeamSection';
import { DeadlinesAndFaqSection } from '@/features/resources/DeadlinesAndFaqSection';
import { ContactAndLocationSection } from '@/features/contact/ContactAndLocationSection';

const TRACKED_SECTIONS = [
  'inicio',
  'etapas',
  'servicios',
  'termometro',
  'equipo',
  'vencimientos',
  'contacto',
];

export default function App() {
  const { activeSection, isScrolled, scrollToSection } = useScrollSpy({
    sectionIds: TRACKED_SECTIONS,
  });

  const [selectedArea, setSelectedArea] = useState('Impuestos');
  const [diagnosticContext, setDiagnosticContext] = useState('');
  const [contactHighlightToken, setContactHighlightToken] = useState(0);
  const [waOpen, setWaOpen] = useState(false);

  const handleConsultArea = useCallback(
    (area, contextNote) => {
      setSelectedArea(area);
      if (contextNote) {
        setDiagnosticContext(contextNote);
      }
      setWaOpen(false);
      setContactHighlightToken((prev) => prev + 1);
      scrollToSection('contacto');
    },
    [scrollToSection]
  );

  return (
    <div className="relative min-h-[100dvh] flex flex-col bg-surface-canvas text-text-primary">
      <AmbientGridBackground />
      <ViewportGuard />

      <div className="relative z-10 flex flex-col min-h-[100dvh]">
        <Navbar
          activeSection={activeSection}
          isScrolled={isScrolled}
          onNavigateSection={scrollToSection}
        />

        <main className="flex-1 pt-[68px]">
          <HeroSection
            onStartDiagnostic={() => scrollToSection('termometro')}
            onOpenWhatsApp={() => setWaOpen(true)}
            onConsultArea={handleConsultArea}
          />

          <StageSelectorSection
            onSelectStageForContact={(area, stageLabel) =>
              handleConsultArea(area, `Etapa seleccionada: ${stageLabel}`)
            }
          />

          <ServicesBentoSection
            onConsultArea={(area, serviceTitle) =>
              handleConsultArea(
                area,
                serviceTitle ? `Servicio de interés: ${serviceTitle}` : undefined
              )
            }
            onStartDiagnostic={() => scrollToSection('termometro')}
          />

          <ThermometerSection
            onApplyDiagnosticToContact={(area, summary) => handleConsultArea(area, summary)}
          />

          <TeamSection
            onConsultMember={(area, memberContext) => handleConsultArea(area, memberContext)}
          />

          <DeadlinesAndFaqSection
            onConsultDeadline={(area, deadlineTitle) =>
              handleConsultArea(area, `Consulta por vencimiento: ${deadlineTitle}`)
            }
          />

          <ContactAndLocationSection
            preselectedArea={selectedArea}
            diagnosticContext={diagnosticContext}
            highlightToken={contactHighlightToken}
            onAreaChange={setSelectedArea}
            onClearContext={() => setDiagnosticContext('')}
          />
        </main>

        <Footer onNavigateSection={scrollToSection} />
      </div>

      <FloatingWhatsApp
        open={waOpen}
        onToggle={() => setWaOpen((prev) => !prev)}
        onClose={() => setWaOpen(false)}
        onGoToContactForm={() => scrollToSection('contacto')}
      />
    </div>
  );
}
