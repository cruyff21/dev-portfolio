import { useState } from 'react';
import { Menu, Whatsapp, Xmark } from 'iconoir-react';
import { CONTACT } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

const QUICK_MSG = 'Olá Victor! Vi seu portfólio e gostaria de conversar sobre um projeto.';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[var(--dc-dark)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#inicio" className="flex items-center gap-3 text-white">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-[var(--dc-pink)]">
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
          </span>
          <span className="text-[20px] tracking-tight">
            <strong className="font-bold text-white">{CONTACT.brandFirst}</strong>
            <span className="font-light text-white/80">{CONTACT.brandSecond}</span>
          </span>
        </a>

        <nav className="hidden items-center lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((item, idx) => (
            <div key={item.href} className="flex items-center">
              {idx > 0 && (
                <span className="mx-4 h-1 w-1 rounded-full bg-white/45" aria-hidden="true" />
              )}
              <a
                href={item.href}
                className={`text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
                  idx === 0 ? 'text-[var(--dc-pink)]' : 'text-white/90 hover:text-[var(--dc-pink)]'
                }`}
              >
                {item.label}
              </a>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppUrl(QUICK_MSG)}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 text-[17px] tracking-tight transition-opacity hover:opacity-85 sm:inline-flex"
          >
            <Whatsapp width={18} height={18} className="text-[var(--dc-pink)]" />
            <span className="font-medium text-[var(--dc-pink)]">{CONTACT.phoneArea}</span>
            <span className="font-light text-white">{CONTACT.phoneRest}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Abrir menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
          >
            {menuOpen ? <Xmark width={18} height={18} /> : <Menu width={18} height={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[var(--dc-dark-deep)] px-6 py-6 lg:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-xs font-bold uppercase tracking-[0.16em] text-white/90 hover:text-[var(--dc-pink)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl(QUICK_MSG)}
              target="_blank"
              rel="noreferrer"
              className="dc-pill-primary mt-2 h-11 px-6"
            >
              <Whatsapp width={15} height={15} />
              <span>Falar no WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
