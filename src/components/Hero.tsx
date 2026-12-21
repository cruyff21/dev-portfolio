import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Whatsapp } from 'iconoir-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { HeroRobot } from './HeroRobot';

const HERO_WHATSAPP_MSG =
  'Olá Victor! Vi seu portfólio e quero conversar sobre um sistema, site ou automação para minha empresa.';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="inicio"
      className="dc-hero-notch relative flex min-h-[610px] flex-col justify-between overflow-hidden bg-[var(--dc-dark)] text-white md:min-h-[670px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,73,124,0.08)_0%,_rgba(31,39,50,0)_58%)]"
      />

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.84 }}
        animate={{ opacity: 1, scale: 1, rotate: 360 }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 0.9, ease: EASE_OUT },
          rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 sm:h-[460px] sm:w-[460px]"
      />

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1, rotate: -360 }}
        transition={{
          opacity: { duration: 0.9, delay: 0.08 },
          scale: { duration: 1, ease: EASE_OUT },
          rotate: { duration: 80, repeat: Infinity, ease: 'linear' },
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--dc-pink)]/20 sm:h-[400px] sm:w-[530px]"
      />

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1, rotate: 360 }}
        transition={{
          opacity: { duration: 0.9, delay: 0.14 },
          scale: { duration: 1.05, ease: EASE_OUT },
          rotate: { duration: 72, repeat: Infinity, ease: 'linear' },
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--dc-teal)]/15 sm:h-[510px] sm:w-[400px]"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-6 pt-12 pb-8 text-center">
        <HeroRobot />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT }}
          className="mt-5 text-[11px] font-bold uppercase tracking-[0.26em] text-[var(--dc-pink)]"
        >
          Sistemas · Sites · Automações
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT }}
          className="mt-4 text-[clamp(2.35rem,5.4vw,4.35rem)] leading-[1.08] tracking-[-0.02em] text-white"
        >
          <span className="font-light">Sua empresa no </span>
          <strong className="font-bold">piloto automático.</strong>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT }}
          className="mt-4 max-w-md text-sm font-light text-white/75 sm:text-base"
        >
          Menos trabalho manual. Mais tempo para vender.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.32, ease: EASE_OUT }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href={buildWhatsAppUrl(HERO_WHATSAPP_MSG)}
            target="_blank"
            rel="noreferrer"
            className="dc-pill-primary h-12 px-9"
          >
            <Whatsapp width={16} height={16} />
            <span>Começar um projeto</span>
            <ArrowUpRight width={15} height={15} />
          </a>

          <a
            href="#projetos"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-7 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10"
          >
            <span>Ver projetos</span>
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="relative z-10 flex flex-col items-center pb-14"
      >
        <a
          href="#intro"
          aria-label="Rolar para baixo"
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/80 p-1 text-white transition-colors hover:border-[var(--dc-pink)]"
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-white"
          />
        </a>
        <ArrowDown width={12} height={12} className="mt-1.5 text-white/45" />
      </motion.div>
    </section>
  );
}
