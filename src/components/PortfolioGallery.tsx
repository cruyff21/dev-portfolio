import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle, Play, QrCode, Whatsapp } from 'iconoir-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectProof,
} from '../data/portfolio';
import { IaraCardPreview } from './IaraInteractiveFlow';

interface PortfolioGalleryProps {
  onSelectProject: (project: ProjectProof) => void;
}

function AppPostoPreviewCard() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1f2732] via-[#263242] to-[#171d26] p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#a0ce4e]/20 px-2.5 py-1 text-[10px] font-semibold text-[#a0ce4e]">
          <Whatsapp width={12} height={12} />
          App-Posto · PWA
        </span>
        <span className="text-[10px] text-white/55">Pista → WhatsApp</span>
      </div>

      <div className="my-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <QrCode width={24} height={24} className="text-[#ff497c]" />
          <p className="mt-2 text-xs font-semibold">QR por frentista</p>
          <p className="mt-0.5 text-[10px] text-white/60">Cadastro em 10s sem app</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <p className="text-lg font-bold text-[#00bea3]">+420</p>
          <p className="mt-1 text-xs font-semibold">Disparos seguros</p>
          <p className="mt-0.5 text-[10px] text-white/60">Sorteios e ofertas no Zap</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-white/65">
        <span>Painel de horários de pico</span>
        <span className="font-semibold text-[#a0ce4e]">3 apps integrados</span>
      </div>
    </div>
  );
}

function FiscalAutoPreviewCard() {
  const items = [
    { label: 'Anexos ZIP abertos e validados', tag: 'Automático' },
    { label: 'Notas separadas por CNPJ ativo', tag: 'Sem erro' },
    { label: 'Certidões SEFA-PA baixadas em lote', tag: 'Em dia' },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#171d26] via-[#1f2732] to-[#1a2a2e] p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#00bea3]/20 px-2.5 py-1 text-[10px] font-semibold text-[#00bea3]">
          Robô Fiscal 24h
        </span>
        <span className="text-[10px] text-white/55">E-mail + SEFA</span>
      </div>

      <div className="my-2 space-y-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2"
          >
            <span className="flex items-center gap-2 text-[11px] text-white/90">
              <CheckCircle width={13} height={13} className="shrink-0 text-[#00bea3]" />
              {item.label}
            </span>
            <span className="text-[10px] font-semibold text-[#f1894c]">{item.tag}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-white/65">
        <span>Zero triagem manual na caixa de entrada</span>
        <span className="font-semibold text-[#00bea3]">Produção</span>
      </div>
    </div>
  );
}

export function PortfolioGallery({ onSelectProject }: PortfolioGalleryProps) {
  const [category, setCategory] = useState<ProjectCategory>('Todos');

  const visibleProjects =
    category === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === category);

  return (
    <section id="projetos" className="bg-[var(--dc-white)] pt-6 pb-20 md:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 text-center">
        <div className="dc-dashed-pink mb-8 h-14" aria-hidden="true" />

        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--dc-pink)]">
          Provas reais · Projetos entregues
        </p>
        <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,2.6rem)] font-semibold text-[var(--dc-heading)]">
          Veja na prática o que já construí
        </h2>
        <p className="mt-3 max-w-xl text-sm text-[var(--dc-body)]">
          Prints reais de sistemas no ar, vídeo da automação fiscal operando e soluções criadas para clientes. Clique em qualquer card para ampliar.
        </p>

        <div
          role="tablist"
          aria-label="Filtrar projetos"
          className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {PROJECT_CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item)}
                className={`relative cursor-pointer pb-1.5 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? 'text-[var(--dc-pink)]'
                    : 'text-[var(--dc-heading)]/70 hover:text-[var(--dc-heading)]'
                }`}
              >
                {item}
                {active && (
                  <motion.span
                    layoutId="dc-filter-underline"
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-[var(--dc-pink)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl px-6 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer overflow-hidden rounded-xl border border-[var(--dc-border)] bg-[var(--dc-white)] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--dc-dark)]">
                {project.mediaType === 'image' && project.mediaSrc && (
                  <img
                    src={project.mediaSrc}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                {project.mediaType === 'video' && project.mediaSrc && (
                  <>
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      onLoadedMetadata={(event) => {
                        event.currentTarget.currentTime = 8;
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    >
                      <source src={`${project.mediaSrc}#t=8`} type="video/webm" />
                    </video>
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[var(--dc-pink)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                      <Play width={11} height={11} />
                      Assistir vídeo
                    </span>
                  </>
                )}

                {project.mediaType === 'preview' &&
                  (project.previewVariant === 'iara' ? (
                    <IaraCardPreview />
                  ) : project.previewVariant === 'posto' ? (
                    <AppPostoPreviewCard />
                  ) : (
                    <FiscalAutoPreviewCard />
                  ))}

                <div className="absolute inset-0 flex flex-col justify-between bg-[var(--dc-dark)]/85 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="self-start rounded-full bg-[var(--dc-pink)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                    {project.badge}
                  </span>

                  <div className="flex items-end justify-between gap-3 text-white">
                    <div>
                      <p className="text-xs text-white/70">{project.clientType}</p>
                      <p className="mt-1 text-base font-semibold">{project.title}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--dc-pink)] text-white">
                      <ArrowUpRight width={18} height={18} />
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5 text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--dc-pink)]">
                    {project.clientType}
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-[var(--dc-muted)]">
                    Ver detalhes →
                  </span>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-[var(--dc-heading)]">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[var(--dc-body)]">
                  {project.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
