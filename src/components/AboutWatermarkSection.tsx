import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, Whatsapp } from 'iconoir-react';
import { CONTACT, SPECIALTIES } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const ABOUT_MSG = 'Olá Victor! Vi seu perfil no portfólio e gostaria de trocar uma ideia sobre um projeto.';

export function AboutWatermarkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SPECIALTIES[activeIndex];

  return (
    <section
      id="sobre"
      className="relative overflow-hidden border-t border-[var(--dc-border)] bg-[var(--dc-white)] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="dc-watermark-vertical pointer-events-none absolute top-1/2 left-2 hidden -translate-y-1/2 select-none text-[130px] leading-none font-extrabold tracking-tight text-[var(--dc-pink)]/[0.08] lg:block xl:left-8"
      >
        victor
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:pl-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--dc-pink)]">
              Quem constrói seu projeto
            </p>

            <div className="mt-6 space-y-2.5">
              {SPECIALTIES.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`block w-full cursor-pointer text-left text-2xl transition-colors sm:text-3xl ${
                      active
                        ? 'font-bold text-[var(--dc-heading)]'
                        : 'font-medium text-[var(--dc-heading)]/25 hover:text-[var(--dc-heading)]/60'
                    }`}
                  >
                    <span>{item.label}</span>{' '}
                    <span
                      className={`text-lg sm:text-xl ${
                        active ? 'text-[var(--dc-pink)]' : 'text-[var(--dc-pink)]/35'
                      }`}
                    >
                      {item.role}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="mt-8 border-t border-[var(--dc-border)] pt-6"
              >
                <p className="text-base font-semibold text-[var(--dc-heading)]">
                  {current.headline}
                </p>
                <p className="mt-2.5 text-sm leading-[1.85] text-[var(--dc-body)]">
                  {current.description}
                </p>
                <p className="mt-3 text-xs font-semibold text-[var(--dc-teal)]">
                  {current.proof}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 lg:col-span-6">
            <div className="relative w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl border-2 border-dashed border-[var(--dc-pink)]/25"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[var(--dc-border)] bg-[var(--dc-dark)] shadow-xl">
                <img
                  src={CONTACT.avatarUrl}
                  alt="Victor Estevam"
                  className="aspect-[4/4.3] w-full object-cover"
                />
                <div className="bg-[var(--dc-dark)] px-6 py-4 text-white">
                  <p className="text-base font-bold">Victor Estevam</p>
                  <p className="text-xs text-white/65">{CONTACT.location}</p>
                </div>
              </div>
            </div>

            <div className="hidden flex-col gap-3 sm:flex">
              <a
                href={buildWhatsAppUrl(ABOUT_MSG)}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--dc-border)] text-[var(--dc-heading)] transition-colors hover:border-[var(--dc-pink)] hover:bg-[var(--dc-pink)] hover:text-white"
              >
                <Whatsapp width={18} height={18} />
              </a>
              <a
                href={CONTACT.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--dc-border)] text-[var(--dc-heading)] transition-colors hover:border-[var(--dc-pink)] hover:bg-[var(--dc-pink)] hover:text-white"
              >
                <Linkedin width={18} height={18} />
              </a>
              <a
                href={CONTACT.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--dc-border)] text-[var(--dc-heading)] transition-colors hover:border-[var(--dc-pink)] hover:bg-[var(--dc-pink)] hover:text-white"
              >
                <Github width={18} height={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center">
          <a
            href={buildWhatsAppUrl(ABOUT_MSG)}
            target="_blank"
            rel="noreferrer"
            className="dc-pill-primary h-12 px-10"
          >
            <Whatsapp width={16} height={16} />
            <span>Conversar no WhatsApp</span>
          </a>
          <div className="dc-dashed-pink mt-6 h-12" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
