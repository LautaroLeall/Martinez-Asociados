// ContactAndLocationSection.jsx — Sección de consulta calificada (381) y ubicación San Luis 309
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ContactForm } from './ContactForm';
import { LocationCard } from './LocationCard';

export function ContactAndLocationSection({
  preselectedArea,
  diagnosticContext,
  highlightToken,
  onAreaChange,
  onClearContext,
}) {
  return (
    <section id="contacto" className="scroll-mt-16 py-12 md:py-16 bg-surface-canvas/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          <ScrollReveal className="lg:col-span-7 min-w-0">
            <ContactForm
              preselectedArea={preselectedArea}
              diagnosticContext={diagnosticContext}
              highlightToken={highlightToken}
              onAreaChange={onAreaChange}
              onClearContext={onClearContext}
            />
          </ScrollReveal>

          <ScrollReveal delay={0.06} className="lg:col-span-5 min-w-0">
            <LocationCard />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
