import {
  Building,
  Cpu,
  Globe,
  RefreshDouble,
  StatsUpSquare,
  Whatsapp,
} from 'iconoir-react';
import { SERVICES } from '../data/portfolio';

const SERVICE_ICONS = {
  gestao: StatsUpSquare,
  whatsapp: Whatsapp,
  fiscal: Building,
  ia: Cpu,
  sites: Globe,
  integracoes: RefreshDouble,
} as const;

export function ServicesGrid() {
  return (
    <section id="servicos" className="bg-[var(--dc-white)] pt-6 pb-20 md:pb-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS];
            return (
              <div
                key={service.id}
                className="group flex flex-col items-center text-center"
              >
                <span
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--dc-border)] bg-[var(--dc-light)]/70 transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ color: service.accent }}
                >
                  <Icon width={28} height={28} />
                </span>

                <h3 className="mt-6 text-lg font-semibold text-[var(--dc-heading)]">
                  {service.title}
                </h3>

                <p className="mt-3 max-w-xs text-[13.5px] leading-[1.8] text-[var(--dc-body)]">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
