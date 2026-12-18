// TeamSection.jsx — Grilla de los 7 integrantes con filtro animado (layoutId) y drawer de perfil
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TEAM_FILTERS, TEAM_MEMBERS } from '@/data/teamData';
import { filterTeamMembers } from '@/lib/validators';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TeamPortrait } from './TeamPortrait';
import { TeamMemberDrawer } from './TeamMemberDrawer';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function TeamSection({ onConsultMember }) {
  const [filter, setFilter] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);

  const visibleMembers = filterTeamMembers(TEAM_MEMBERS, filter);

  return (
    <section
      id="equipo"
      className="scroll-mt-16 py-12 md:py-16 bg-transparent border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <SectionHeader
            eyebrow="Humanización y Respaldo"
            title="Nuestro equipo multidisciplinario"
            description="Profesionales reales que te atienden por su nombre en San Luis 309 o por videollamada. Tocá cualquier perfil para ver en qué te puede ayudar."
          />

          {/* Filtro simétrico: columna ordenada en móvil 360px y fila compacta en sm+ */}
          <div
            role="group"
            aria-label="Filtrar equipo por área"
            className="grid grid-cols-1 sm:inline-flex items-stretch sm:items-center gap-1 p-1 rounded-xl bg-surface-alt border border-border-subtle w-full sm:w-auto self-start lg:self-auto"
          >
            {TEAM_FILTERS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.id)}
                  className={`relative px-3.5 py-2 min-h-[40px] sm:min-h-[38px] rounded-lg text-[13px] font-semibold text-center whitespace-nowrap transition-colors duration-150 ${active ? 'text-on-primary' : 'text-text-secondary hover:text-text-primary'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="team-filter-pill"
                      transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
                      className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Grilla de integrantes */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleMembers.map((member) => (
              <motion.article
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
                className="group surface-card hover:border-primary/40 hover:shadow-card-hover p-5 flex flex-col items-center text-center min-w-0"
              >
                <div className="w-20 h-20 rounded-full p-0.5 border-2 border-primary group-hover:border-secondary transition-colors duration-200 mb-3 overflow-hidden bg-surface-alt shrink-0">
                  <TeamPortrait member={member} />
                </div>

                <h3 className="font-serif text-base font-semibold text-text-primary leading-snug">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-primary mt-1 leading-snug">
                  {member.title}
                </p>
                <p className="text-[13px] leading-relaxed text-text-secondary mt-2 flex-1">
                  {member.focus}
                </p>

                <div className="mt-4 pt-3 w-full border-t border-border-subtle flex flex-col items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.07em] text-text-secondary">
                    {member.specialty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:text-primary-hover min-h-[36px] px-2.5 rounded-lg hover:bg-primary-light/50 transition-colors"
                  >
                    <span>Ver perfil</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <TeamMemberDrawer
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
        onConsultMember={onConsultMember}
      />
    </section>
  );
}
