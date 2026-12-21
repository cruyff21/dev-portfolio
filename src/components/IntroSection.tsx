import { buildWhatsAppUrl } from '../utils/whatsapp';

const INTRO_MSG = 'Olá Victor! Quero entender como você pode ajudar a estruturar ou automatizar minha empresa.';

export function IntroSection() {
  return (
    <section id="intro" className="bg-[var(--dc-white)] pb-4">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <div className="dc-dashed-pink h-16" aria-hidden="true" />

        <h2 className="mt-8 text-[clamp(1.75rem,3.1vw,2.45rem)] leading-[1.25] font-semibold tracking-[-0.015em] text-[var(--dc-heading)]">
          Tecnologia sob medida pensada para o resultado do seu negócio
        </h2>

        <p className="mt-5 max-w-2xl text-sm leading-[1.85] text-[var(--dc-body)] sm:text-[15px]">
          Ter presença digital ou planilhas soltas já não basta. Eu construo{' '}
          <strong className="font-semibold text-[var(--dc-heading)]">
            sistemas práticos, sites de conversão e automações reais
          </strong>{' '}
          que economizam horas da sua equipe e facilitam a vida de quem compra de você.
        </p>

        <div className="dc-dashed-pink mt-8 h-12" aria-hidden="true" />

        <a
          href={buildWhatsAppUrl(INTRO_MSG)}
          target="_blank"
          rel="noreferrer"
          className="dc-pill-outline mt-6 h-12 px-10"
        >
          Falar no WhatsApp
        </a>

        <div className="dc-dashed-pink mt-6 h-14" aria-hidden="true" />
      </div>
    </section>
  );
}
