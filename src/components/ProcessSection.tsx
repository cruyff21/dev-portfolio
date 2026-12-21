import { PROCESS_STEPS } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const PROCESS_MSG = 'Olá Victor! Quero agendar um diagnóstico rápido para o meu projeto.';

export function ProcessSection() {
  return (
    <section id="processo" className="relative bg-[var(--dc-white)]">
      <div className="dc-angled-band relative bg-[var(--dc-dark)] pt-24 pb-28 text-white md:pt-32 md:pb-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col items-center text-center">
            <div className="dc-dashed-light mb-6 h-12" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--dc-pink)]">
              Como funciona trabalhar comigo
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.45rem)] font-semibold text-white">
              Do primeiro contato ao sistema em operação
            </h2>
          </div>

          <div className="relative space-y-12 md:space-y-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-14 bottom-14 left-1/2 hidden w-px -translate-x-1/2 border-l-2 border-dashed border-white/15 md:block"
            />

            {PROCESS_STEPS.map((step, idx) => {
              const even = idx % 2 === 1;
              return (
                <div
                  key={step.number}
                  className="grid items-center gap-6 md:grid-cols-[1fr_210px_1fr] md:gap-10"
                >
                  <div
                    className={`flex flex-col ${
                      even
                        ? 'md:order-1 md:items-end md:text-right'
                        : 'md:order-1 md:items-end md:text-right'
                    }`}
                  >
                    {!even ? (
                      <div className="flex items-baseline gap-3">
                        <span
                          className="text-6xl leading-none font-extrabold tracking-tight sm:text-7xl"
                          style={{ color: step.color }}
                        >
                          {step.number}
                        </span>
                        <h3 className="text-2xl font-semibold text-white sm:text-3xl">
                          {step.title}
                        </h3>
                      </div>
                    ) : (
                      <p className="max-w-sm text-sm leading-[1.85] text-white/70">
                        {step.description}
                      </p>
                    )}
                  </div>

                  <div className="relative z-10 mx-auto flex items-center justify-center md:order-2">
                    <div
                      className="h-44 w-44 overflow-hidden rounded-full border-4 bg-[var(--dc-dark-card)] shadow-2xl transition-transform duration-500 hover:scale-105 sm:h-48 sm:w-48"
                      style={{ borderColor: `${step.color}55` }}
                    >
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col md:order-3 md:items-start md:text-left">
                    {even ? (
                      <div className="flex items-baseline gap-3">
                        <h3 className="text-2xl font-semibold text-white sm:text-3xl">
                          {step.title}
                        </h3>
                        <span
                          className="text-6xl leading-none font-extrabold tracking-tight sm:text-7xl"
                          style={{ color: step.color }}
                        >
                          {step.number}
                        </span>
                      </div>
                    ) : (
                      <p className="max-w-sm text-sm leading-[1.85] text-white/70">
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 flex flex-col items-center">
            <div className="dc-dashed-light mb-6 h-10" aria-hidden="true" />
            <a
              href={buildWhatsAppUrl(PROCESS_MSG)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-10 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--dc-heading)] shadow-xl transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--dc-pink)] hover:text-white"
            >
              Começar meu projeto
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
