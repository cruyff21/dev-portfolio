import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  Eye,
  Folder,
  Page,
  Sparks,
  WarningTriangle,
} from 'iconoir-react';

interface SamplePdf {
  id: string;
  fileName: string;
  origin: string;
  category: string;
  docType: string;
  company: string;
  competence: string;
  confidence: number;
  needsReview?: boolean;
  folderPath: string;
}

const SAMPLE_PDFS: SamplePdf[] = [
  {
    id: 'darf',
    fileName: 'scan_0842_sem_nome.pdf',
    origin: 'Scanner do escritório',
    category: 'Fiscal',
    docType: 'Guia DARF',
    company: 'Distribuidora Norte Ltda',
    competence: 'Nov / 2026',
    confidence: 99,
    folderPath: 'Distribuidora Norte / Fiscal / DARF',
  },
  {
    id: 'sefa',
    fileName: 'anexo_email_194.pdf',
    origin: 'E-mail de fornecedor',
    category: 'Fiscal',
    docType: 'Certidão Negativa SEFA',
    company: 'Auto Posto Pará',
    competence: 'Nov / 2026',
    confidence: 98,
    folderPath: 'Auto Posto Pará / Certidões / SEFA',
  },
  {
    id: 'folha',
    fileName: 'doc_whatsapp_22.pdf',
    origin: 'Enviado no WhatsApp',
    category: 'Trabalhista',
    docType: 'Folha de Pagamento',
    company: 'Clínica Vida & Saúde',
    competence: 'Out / 2026',
    confidence: 99,
    folderPath: 'Clínica Vida / Trabalhista / Folha',
  },
  {
    id: 'revisao',
    fileName: 'foto_comprovante_torto.pdf',
    origin: 'Foto enviada pelo cliente',
    category: 'Contábil',
    docType: 'Comprovante Bancário',
    company: 'Comercial Tucuruí ME',
    competence: 'Nov / 2026',
    confidence: 68,
    needsReview: true,
    folderPath: 'Comercial Tucuruí / Contábil / Comprovantes',
  },
];

export function IaraCardPreview() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  const currentDoc = SAMPLE_PDFS[step];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0c1424] via-[#132038] to-[#0b1322] p-5 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#38bdf8]/15 blur-2xl"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/15 px-2.5 py-1 text-[10px] font-semibold text-[#38bdf8]">
          <Sparks width={12} height={12} />
          IAra PDF · Fluxo interativo
        </span>
        <span className="text-[10px] font-semibold text-[#00bea3]">99% acerto</span>
      </div>

      <div className="relative z-10 my-2 grid grid-cols-[1fr_auto_1.2fr] items-center gap-2">
        <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
          <div className="flex items-center gap-1.5 text-[#ff497c]">
            <Page width={14} height={14} />
            <span className="text-[9px] font-bold uppercase tracking-wider">PDF solto</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={currentDoc.fileName}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="mt-1.5 truncate font-mono text-[10px] text-white/85"
            >
              {currentDoc.fileName}
            </motion.p>
          </AnimatePresence>
          <p className="mt-0.5 truncate text-[9px] text-white/45">{currentDoc.origin}</p>
        </div>

        <motion.div
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#38bdf8]/20 text-[#38bdf8]"
        >
          <ArrowRight width={13} height={13} />
        </motion.div>

        <div className="rounded-lg border border-[#00bea3]/35 bg-[#00bea3]/10 p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#00bea3]">
              Classificado
            </span>
            <span className="font-mono text-[10px] font-bold text-[#00bea3]">
              {currentDoc.confidence}%
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentDoc.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <p className="mt-1 truncate text-[11px] font-semibold text-white">
                {currentDoc.docType}
              </p>
              <p className="truncate text-[9px] text-white/70">{currentDoc.company}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-white/65">
        <span>Clique para testar o fluxo ao vivo</span>
        <span className="font-semibold text-[#38bdf8]">Simular PDF →</span>
      </div>
    </div>
  );
}

export function IaraInteractiveDemo() {
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_PDFS[0].id);
  const [phase, setPhase] = useState<'reading' | 'done'>('done');
  const [approvedReview, setApprovedReview] = useState(false);

  const doc = SAMPLE_PDFS.find((item) => item.id === selectedId) ?? SAMPLE_PDFS[0];

  function selectDocument(id: string) {
    setSelectedId(id);
    setApprovedReview(false);
    setPhase('reading');
  }

  useEffect(() => {
    if (phase !== 'reading') return;
    const timer = window.setTimeout(() => setPhase('done'), 650);
    return () => window.clearTimeout(timer);
  }, [phase, selectedId]);

  const isPendingReview = Boolean(doc.needsReview && !approvedReview);

  return (
    <div className="overflow-hidden rounded-xl border border-[#24324a] bg-[#0c1424] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#101b30] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#38bdf8]/15 text-[#38bdf8]">
            <Sparks width={15} height={15} />
          </span>
          <div>
            <p className="text-xs font-bold text-white">IAra PDF — Demonstração interativa</p>
            <p className="text-[11px] text-white/60">
              Clique em um PDF abaixo para ver como a IAra lê, identifica e arquiva sozinha
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[#00bea3]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#00bea3]">
          Teste ao vivo
        </span>
      </div>

      <div className="p-5">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLE_PDFS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectDocument(item.id)}
                className={`flex cursor-pointer flex-col items-start rounded-lg border p-3 text-left transition-all ${
                  active
                    ? 'border-[#38bdf8] bg-[#38bdf8]/15 text-white'
                    : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25 hover:text-white'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <Page width={14} height={14} className={active ? 'text-[#38bdf8]' : 'text-[#ff497c]'} />
                  {item.needsReview && (
                    <span className="rounded bg-[#f1894c]/20 px-1.5 py-0.5 text-[9px] font-bold text-[#f1894c]">
                      Revisão
                    </span>
                  )}
                </div>
                <p className="mt-2 w-full truncate font-mono text-[11px] font-medium">
                  {item.fileName}
                </p>
                <p className="mt-0.5 text-[10px] text-white/50">{item.origin}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid items-stretch gap-4 md:grid-cols-[0.95fr_auto_1.25fr]">
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#121e33] p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
              1. Entrada (PDF bagunçado)
            </p>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#ff497c]/15 text-[#ff497c]">
                <Page width={22} height={22} />
              </span>
              <div className="min-w-0">
                <p className="truncate font-mono text-xs font-semibold text-white">
                  {doc.fileName}
                </p>
                <p className="mt-0.5 text-[11px] text-white/55">Origem: {doc.origin}</p>
              </div>
            </div>

            <div className="mt-4 space-y-1.5 rounded-lg border border-white/8 bg-[#0b1322] p-3">
              <div className="h-2 w-3/4 rounded bg-white/15" />
              <div className="h-2 w-1/2 rounded bg-white/10" />
              <div className="h-2 w-5/6 rounded bg-white/10" />
              <div className="h-2 w-2/3 rounded bg-white/10" />
            </div>

            {phase === 'reading' && (
              <motion.div
                initial={{ top: 0 }}
                animate={{ top: '100%' }}
                transition={{ duration: 0.6, ease: 'linear' }}
                className="pointer-events-none absolute right-0 left-0 h-1 bg-[#38bdf8] shadow-[0_0_16px_#38bdf8]"
              />
            )}
          </div>

          <div className="flex flex-row items-center justify-center gap-2 md:flex-col">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                phase === 'reading'
                  ? 'border-[#38bdf8] bg-[#38bdf8]/20 text-[#38bdf8]'
                  : 'border-[#00bea3] bg-[#00bea3]/20 text-[#00bea3]'
              }`}
            >
              <Eye width={18} height={18} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">
              {phase === 'reading' ? 'Lendo...' : 'IAra leu'}
            </span>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#121e33] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                2. Resultado automático
              </p>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                  isPendingReview
                    ? 'bg-[#f1894c]/20 text-[#f1894c]'
                    : 'bg-[#00bea3]/20 text-[#00bea3]'
                }`}
              >
                {phase === 'reading'
                  ? 'Analisando...'
                  : approvedReview
                    ? '100% validado'
                    : `${doc.confidence}% confiança`}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {phase === 'reading' ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 space-y-2.5"
                >
                  <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-white/10" />
                  <div className="h-8 w-full animate-pulse rounded bg-white/10" />
                </motion.div>
              ) : (
                <motion.div
                  key={`${doc.id}-${approvedReview}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-3 space-y-3"
                >
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-lg bg-[#0b1322] p-2.5">
                      <p className="text-[10px] text-white/45">Tipo identificado</p>
                      <p className="mt-0.5 font-semibold text-white">{doc.docType}</p>
                    </div>
                    <div className="rounded-lg bg-[#0b1322] p-2.5">
                      <p className="text-[10px] text-white/45">Empresa</p>
                      <p className="mt-0.5 truncate font-semibold text-white">{doc.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="rounded bg-[#38bdf8]/15 px-2 py-0.5 font-semibold text-[#38bdf8]">
                      {doc.category}
                    </span>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-white/80">
                      {doc.competence}
                    </span>
                    <span className="inline-flex items-center gap-1 text-white/65">
                      <Folder width={12} height={12} />
                      <span className="truncate">{doc.folderPath}</span>
                    </span>
                  </div>

                  {isPendingReview ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#f1894c]/35 bg-[#f1894c]/10 px-3 py-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#f1894c]">
                        <WarningTriangle width={14} height={14} />
                        Confiança baixa — enviado para revisão rápida
                      </span>
                      <button
                        type="button"
                        onClick={() => setApprovedReview(true)}
                        className="cursor-pointer rounded-full bg-[#f1894c] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                      >
                        Aprovar em 1 clique
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 rounded-lg border border-[#00bea3]/30 bg-[#00bea3]/10 px-3 py-2 text-[11px] text-[#00bea3]">
                      <CheckCircle width={15} height={15} />
                      <span>
                        {approvedReview
                          ? 'Aprovado! A IAra aprendeu este padrão para os próximos envios.'
                          : 'Arquivado e disponível na busca instantânea sem intervenção manual.'}
                      </span>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
