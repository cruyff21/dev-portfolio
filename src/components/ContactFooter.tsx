import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Whatsapp } from 'iconoir-react';
import { CONTACT } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function ContactFooter() {
  const [selectedTopic, setSelectedTopic] = useState<string>(CONTACT.quickTopics[0]);
  const [copied, setCopied] = useState(false);

  const message = `Olá Victor! Vim pelo seu portfólio. ${selectedTopic}.`;

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(CONTACT.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer id="contato" className="bg-[var(--dc-white)]">
      <div className="dc-footer-angle bg-[var(--dc-dark)] pt-24 pb-12 text-white md:pt-32">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="mx-auto mb-6 flex justify-center">
            <div className="dc-dashed-light h-10" aria-hidden="true" />
          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--dc-pink)]">
            Vamos começar
          </p>

          <h2 className="mt-3 text-[clamp(2rem,4.2vw,3.3rem)] leading-[1.12] font-bold text-white">
            Qual projeto ou automação você quer tirar do papel?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-[1.8] text-white/70">
            Selecione o que faz mais sentido para sua empresa e abra a conversa direto comigo no
            WhatsApp ou conecte-se pelo LinkedIn.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {CONTACT.quickTopics.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[var(--dc-pink)] bg-[var(--dc-pink)] text-white'
                      : 'border-white/15 bg-white/5 text-white/75 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildWhatsAppUrl(message)}
              target="_blank"
              rel="noreferrer"
              className="dc-pill-primary h-13 px-9"
            >
              <Whatsapp width={17} height={17} />
              <span>Chamar no WhatsApp agora</span>
              <ArrowUpRight width={16} height={16} />
            </a>

            <a
              href={CONTACT.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-13 items-center gap-2 rounded-full border border-white/25 px-7 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Linkedin width={16} height={16} />
              <span>Abrir LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={copyPhone}
              className="inline-flex h-13 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-xs font-medium text-white/85 transition-colors hover:border-white/40"
            >
              {copied ? (
                <Check width={15} height={15} className="text-[var(--dc-teal)]" />
              ) : (
                <Copy width={15} height={15} />
              )}
              <span>{copied ? 'Copiado!' : CONTACT.phoneDisplay}</span>
            </button>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-6xl border-t border-white/10 px-6 pt-8 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/55 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--dc-pink)]" />
              <span className="font-semibold text-white">
                {CONTACT.brandFirst} {CONTACT.brandSecond}
              </span>
              <span>·</span>
              <span>{CONTACT.location}</span>
            </div>

            <div className="flex items-center gap-6">
              <a
                href={buildWhatsAppUrl('Olá Victor! Vim pelo seu portfólio.')}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--dc-pink)]"
              >
                WhatsApp
              </a>
              <a
                href={CONTACT.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--dc-pink)]"
              >
                LinkedIn
              </a>
              <a
                href={CONTACT.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--dc-pink)]"
              >
                <Github width={14} height={14} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
