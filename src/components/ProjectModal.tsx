import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle, Github, Globe, Whatsapp, Xmark } from 'iconoir-react';
import type { ProjectProof } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { IaraInteractiveDemo } from './IaraInteractiveFlow';

interface ProjectModalProps {
  project: ProjectProof | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--dc-dark-deep)]/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[var(--dc-white)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--dc-border)] px-6 py-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--dc-pink)]">
                  {project.clientType} · {project.badge}
                </p>
                <h3 className="mt-0.5 text-xl font-bold text-[var(--dc-heading)]">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--dc-border)] text-[var(--dc-heading)] transition-colors hover:bg-[var(--dc-light)]"
              >
                <Xmark width={18} height={18} />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {project.previewVariant === 'iara' && <IaraInteractiveDemo />}

              {project.mediaType === 'image' && project.mediaSrc && (
                <div className="overflow-hidden rounded-xl border border-[var(--dc-border)] bg-[var(--dc-light)]">
                  <img
                    src={project.mediaSrc}
                    alt={project.title}
                    className="w-full object-cover"
                  />
                </div>
              )}

              {project.mediaType === 'video' && project.mediaSrc && (
                <div className="overflow-hidden rounded-xl border border-[var(--dc-border)] bg-[var(--dc-dark)]">
                  <video
                    src={project.mediaSrc}
                    controls
                    autoPlay
                    muted
                    playsInline
                    className="w-full"
                  />
                </div>
              )}

              {project.secondaryImage && (
                <div className="overflow-hidden rounded-xl border border-[var(--dc-border)] bg-[var(--dc-light)]">
                  <img
                    src={project.secondaryImage}
                    alt={`${project.title} — visão completa`}
                    className="w-full object-cover"
                  />
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--dc-border)] bg-[var(--dc-light)]/60 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--dc-orange)]">
                    O desafio antes
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--dc-body)]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--dc-border)] bg-[var(--dc-light)]/60 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--dc-teal)]">
                    O que foi construído
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--dc-heading)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--dc-heading)]">
                  Resultados na prática
                </p>
                <ul className="mt-3 space-y-2.5">
                  {project.results.map((result) => (
                    <li
                      key={result}
                      className="flex items-start gap-2.5 text-sm text-[var(--dc-body)]"
                    >
                      <CheckCircle
                        width={17}
                        height={17}
                        className="mt-0.5 shrink-0 text-[var(--dc-teal)]"
                      />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--dc-border)] bg-[var(--dc-light)]/60 px-6 py-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--dc-border)] bg-white px-4 text-xs font-semibold text-[var(--dc-heading)] transition-colors hover:border-[var(--dc-heading)]"
                  >
                    <Globe width={15} height={15} />
                    <span>Abrir site no ar</span>
                    <ArrowUpRight width={14} height={14} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--dc-border)] bg-white px-4 text-xs font-medium text-[var(--dc-body)] transition-colors hover:text-[var(--dc-heading)]"
                  >
                    <Github width={15} height={15} />
                    <span>Código (técnico)</span>
                  </a>
                )}
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Olá Victor! Vi o projeto "${project.title}" no seu portfólio e quero conversar sobre algo parecido para minha empresa.`
                )}
                target="_blank"
                rel="noreferrer"
                className="dc-pill-primary h-11 px-7"
              >
                <Whatsapp width={15} height={15} />
                <span>Quero algo parecido</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
