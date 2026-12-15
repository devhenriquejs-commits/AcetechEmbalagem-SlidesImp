import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { DECK, type ApprovalRecord } from "./data/deck";
import { DeckControls, DeckHeader, DeckOverview } from "./components/DeckChrome";
import { ApprovalModal } from "./components/ApprovalModal";
import {
  ClosingSlide,
  ControleSlide,
  EstoqueSlide,
  LotesSlide,
  PerformanceSlide,
  PortalSlide,
  RatSlide,
} from "./components/Slides";

export default function App() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [approvalOpen, setApprovalOpen] = useState(false);
  const [approval, setApproval] = useState<ApprovalRecord | null>(null);
  const rafRef = useRef(0);

  /* Slide ativo + progresso da leitura */
  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);

      const header = document.getElementById("deck-header");
      const headerH = header ? header.getBoundingClientRect().height : 72;
      const probe = headerH + window.innerHeight * 0.38;

      let next = 0;
      DECK.forEach((slide, index) => {
        const el = document.getElementById(slide.id);
        if (el && el.getBoundingClientRect().top <= probe) next = index;
      });
      setActive(next);
    };

    const schedule = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  /* Navegação por slide */
  const goTo = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(DECK.length - 1, index));
    const el = document.getElementById(DECK[clamped].id);
    if (el) el.scrollIntoView({ block: "start" });
    setActive(clamped);
  }, []);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openApproval = useCallback(() => setApprovalOpen(true), []);
  const closeApproval = useCallback(() => setApprovalOpen(false), []);
  const handleApprove = useCallback((record: ApprovalRecord) => setApproval(record), []);

  /* Fecha o sumário antes de saltar (para liberar o scroll do body) */
  const handleJump = useCallback(
    (index: number) => {
      setMenuOpen(false);
      window.setTimeout(() => goTo(index), 0);
    },
    [goTo]
  );

  /* Teclado: setas, PageUp/PageDown, Home/End */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (menuOpen || approvalOpen) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target.isContentEditable
        ) {
          return;
        }
      }

      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        goTo(active + 1);
      } else if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowUp" ||
        event.key === "PageUp"
      ) {
        event.preventDefault();
        goTo(active - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(DECK.length - 1);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, approvalOpen, goTo, menuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#portal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg"
      >
        Ir para o conteúdo da apresentação
      </a>

      <DeckHeader
        activeIndex={active}
        progress={progress}
        menuOpen={menuOpen}
        onOpenMenu={openMenu}
      />

      <main id="conteudo" className="deck-main">
        <h1 className="sr-only">
          Apresentação do Projeto — Sistema Casa de Tintas e Operação de Impressão da Acetech
          Embalagens
        </h1>

        <PortalSlide />
        <ControleSlide />
        <RatSlide />
        <PerformanceSlide />
        <LotesSlide />
        <EstoqueSlide />
        <ClosingSlide approval={approval} onOpenApproval={openApproval} />
      </main>

      <DeckControls
        activeIndex={active}
        onPrev={() => goTo(active - 1)}
        onNext={() => goTo(active + 1)}
        onJump={goTo}
      />

      <DeckOverview
        open={menuOpen}
        activeIndex={active}
        onClose={closeMenu}
        onJump={handleJump}
      />

      <ApprovalModal open={approvalOpen} onClose={closeApproval} onApprove={handleApprove} />
    </MotionConfig>
  );
}
