import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutGrid, X } from "lucide-react";
import { DECK } from "../data/deck";
import { cn } from "../utils/cn";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const pad = (n: number) => String(n).padStart(2, "0");

/* ================================================================== */
/*  Barra fixa — mesma identidade visual do topo dos slides            */
/* ================================================================== */

export function DeckHeader({
  activeIndex,
  progress,
  menuOpen,
  onOpenMenu,
}: {
  activeIndex: number;
  progress: number;
  menuOpen: boolean;
  onOpenMenu: () => void;
}) {
  const meta = DECK[activeIndex] ?? DECK[0];

  return (
    <header id="deck-header" className="fixed inset-x-0 top-0 z-50 bg-navy text-white">
      <div className="deck-header-row mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12 xl:px-16">
        <a
          href="#portal"
          className="flex min-w-0 items-center gap-3 rounded-md"
          aria-label="Acetech Embalagens — voltar ao slide 01 (Portal)"
        >
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-[6px] bg-white/10 ring-1 ring-white/15 sm:h-9 sm:w-9"
            aria-hidden="true"
          >
            <span className="grid grid-cols-2 gap-[2px]">
              <span className="block h-[6px] w-[6px] rounded-[1px] bg-[#009FE3]" />
              <span className="block h-[6px] w-[6px] rounded-[1px] bg-[#E6007E]" />
              <span className="block h-[6px] w-[6px] rounded-[1px] bg-[#FFD100]" />
              <span className="block h-[6px] w-[6px] rounded-[1px] bg-white" />
            </span>
          </span>

          <span className="flex min-w-0 flex-col leading-none">
            <span className="whitespace-nowrap font-display text-[14px] font-extrabold uppercase leading-none tracking-[0.04em] text-white sm:text-[18px] lg:text-[20px]">
              Acetech Embalagens
            </span>
            <span
              className="mt-1 hidden truncate text-[9.5px] font-medium uppercase leading-none tracking-[0.15em] text-slate-400 lg:block"
              title={meta.headerSub}
            >
              {meta.headerSub}
            </span>
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-coral md:hidden">
            {meta.num}/{pad(DECK.length)}
          </span>
          <span className="hidden font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.14em] text-coral md:inline lg:text-[13px]">
            Slide {meta.num} <span className="text-coral/50">·</span> {meta.label}
          </span>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="deck-overview"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold leading-none text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Sumário</span>
            <span className="sr-only sm:hidden">Abrir sumário</span>
          </button>
        </div>
      </div>

      {/* Progresso da apresentação */}
      <div className="h-[2px] w-full bg-white/10" aria-hidden="true">
        <div
          className="h-full bg-coral transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(Math.min(100, Math.max(0, progress * 100)))}%` }}
        />
      </div>
    </header>
  );
}

/* ================================================================== */
/*  Sumário — salto direto para qualquer slide                         */
/* ================================================================== */

export function DeckOverview({
  open,
  activeIndex,
  onClose,
  onJump,
}: {
  open: boolean;
  activeIndex: number;
  onClose: () => void;
  onJump: (index: number) => void;
}) {
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="overview"
          id="deck-overview"
          role="dialog"
          aria-modal="true"
          aria-label="Sumário da apresentação"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Fechar sumário"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-navy/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-navy text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-7 sm:py-6">
              <div className="min-w-0">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-coral">
                  Acetech Embalagens · Apresentação de Projeto
                </p>
                <h2 className="mt-2 font-display text-[22px] font-extrabold leading-tight tracking-tight sm:text-[26px]">
                  Sumário da apresentação
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar sumário"
                autoFocus
                className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ol className="deck-scroll max-h-[58svh] overflow-y-auto p-2.5 sm:p-3">
              {DECK.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={slide.id}>
                    <button
                      type="button"
                      onClick={() => onJump(index)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "grid w-full grid-cols-[32px_1fr_auto] items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors sm:gap-4 sm:px-4",
                        isActive ? "bg-white/10" : "hover:bg-white/5"
                      )}
                    >
                      <span className="font-mono text-[12px] font-semibold text-coral">
                        {slide.num}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[14px] font-bold leading-snug sm:text-[15.5px]">
                          {slide.navTitle}
                        </span>
                        <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
                          {slide.label}
                        </span>
                      </span>
                      <ChevronRight
                        className="h-4 w-4 text-slate-500"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="border-t border-white/10 px-5 py-3.5 text-[11px] leading-snug text-slate-400 sm:px-7">
              Use ← → ou PageUp / PageDown para navegar. Esc fecha o sumário.
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* ================================================================== */
/*  Controles — trilha lateral (desktop) + pílula inferior             */
/* ================================================================== */

export function DeckControls({
  activeIndex,
  onPrev,
  onNext,
  onJump,
}: {
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onJump: (index: number) => void;
}) {
  const total = DECK.length;
  const isFirst = activeIndex <= 0;
  const isLast = activeIndex >= total - 1;

  return (
    <>
      {/* Trilha vertical de slides (telas grandes) */}
      <nav
        aria-label="Ir para um slide"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 2xl:flex"
      >
        {DECK.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onJump(index)}
              title={`${slide.num} · ${slide.label}`}
              aria-label={`Ir para o slide ${slide.num}: ${slide.navTitle}`}
              aria-current={isActive ? "true" : undefined}
              className="group grid h-5 w-5 place-items-center"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "rounded-full transition-all duration-300",
                  isActive
                    ? "h-5 w-[7px] bg-coral"
                    : "h-[7px] w-[7px] bg-slate-300 group-hover:scale-125 group-hover:bg-slate-500"
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* Pílula de navegação — sempre visível */}
      <div
        role="group"
        aria-label="Navegação entre slides"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-white/90 p-1.5 shadow-lg shadow-slate-900/10 backdrop-blur-md sm:bottom-6 sm:right-6"
      >
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          aria-label="Slide anterior"
          className="grid h-8 w-8 place-items-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="px-1.5 font-mono text-[11px] font-semibold leading-none tabular-nums text-slate-700">
          {DECK[activeIndex]?.num ?? "01"}{" "}
          <span className="text-slate-400">/ {pad(total)}</span>
        </span>
        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          aria-label="Próximo slide"
          className="grid h-8 w-8 place-items-center rounded-full bg-navy text-white transition-colors hover:bg-navy-soft disabled:opacity-30 disabled:hover:bg-navy"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
