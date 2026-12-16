// TeamMemberDrawer.jsx — Drawer editorial del integrante con CTA usando shortName explícito
import { ArrowRight, CheckCircle2, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { TeamPortrait } from './TeamPortrait';

export function TeamMemberDrawer({ member, onClose, onConsultMember }) {
  return (
    <Drawer
      open={Boolean(member)}
      onClose={onClose}
      eyebrow={member?.specialty ?? ''}
      title={member?.name ?? ''}
      subtitle={member?.title ?? ''}
      icon={<UserCheck className="w-5 h-5" aria-hidden="true" />}
      widthClass="max-w-[540px]"
      footer={
        member ? (
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              const area = member.targetServiceArea;
              const context = `Consulta dirigida a ${member.name} (${member.specialty})`;
              onClose();
              onConsultMember(area, context);
            }}
          >
            <span>Consultar con el área de {member.shortName}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Button>
        ) : null
      }
    >
      {member && (
        <div className="divide-y divide-border-subtle">
          <div className="pb-5 flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div className="w-20 h-20 rounded-full p-0.5 border-2 border-primary overflow-hidden bg-surface-alt shrink-0">
              <TeamPortrait member={member} size="lg" />
            </div>
            <div className="text-center sm:text-left min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                Quién te atiende
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-text-primary mt-1">
                {member.plainBio}
              </p>
            </div>
          </div>

          <div className="py-5 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
              En qué te puede ayudar concretamente
            </p>
            <ul className="space-y-2.5 text-sm leading-relaxed text-text-primary">
              {member.helpsWith.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-accent-gold">
              Ideal si sos...
            </p>
            <p className="text-sm leading-relaxed text-text-secondary border-l-2 border-primary pl-3.5">
              {member.idealFor}
            </p>
          </div>
        </div>
      )}
    </Drawer>
  );
}
