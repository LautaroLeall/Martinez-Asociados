// ContactAndLocationSection.jsx — Vista limpia y centrada del flujo estricto de Consulta ($20.000)
import { ContactForm } from './ContactForm';

export function ContactAndLocationSection({
  preselectedArea,
  prefillReason,
  diagnosticContext,
  highlightToken,
  onAreaChange,
  onClearContext,
}) {
  return (
    <section id="contacto" className="py-8 md:py-12 bg-transparent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ContactForm
          preselectedArea={preselectedArea}
          prefillReason={prefillReason}
          diagnosticContext={diagnosticContext}
          highlightToken={highlightToken}
          onAreaChange={onAreaChange}
          onClearContext={onClearContext}
        />
      </div>
    </section>
  );
}
