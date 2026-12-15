import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "../utils/cn";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/*  Reveal — entrada suave, disparada quando o bloco aparece na tela   */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  SlideShell — estrutura fiel ao layout dos slides da apresentação   */
/*  título + subtítulo / captura à esquerda / texto à direita / rodapé */
/* ------------------------------------------------------------------ */

export function SlideShell({
  id,
  title,
  subtitle,
  visual,
  children,
}: {
  id: string;
  title: ReactNode;
  subtitle?: ReactNode;
  visual: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="deck-slide">
      <div className="deck-slide__inner">
        <Reveal y={14}>
          <h2
            id={`${id}-title`}
            className="font-display text-[27px] font-extrabold leading-[1.1] tracking-[-0.025em] text-slate-800 sm:text-[34px] lg:text-[38px] xl:text-[42px] 2xl:text-[46px]"
          >
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-2 max-w-3xl text-[15px] leading-snug text-slate-500 sm:text-[17px] lg:text-[19px]">
              {subtitle}
            </p>
          ) : null}
        </Reveal>

        <div className="mt-5 grid flex-1 grid-cols-1 items-start gap-7 sm:mt-6 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          <Reveal delay={0.06} className="min-w-0 lg:col-span-7">
            {visual}
          </Reveal>

          <Reveal delay={0.12} className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-5">
            {children}
          </Reveal>
        </div>

        <div className="flex items-end justify-between gap-6 pt-6 sm:pt-8">
          <p className="pr-36 text-[11px] leading-snug text-slate-400 sm:pr-48 sm:text-xs xl:pr-0">
            Desenvolvido por{" "}
            <span className="font-medium text-slate-500">Henrique Pereira Lima</span> · Colorista
            · ACETECH
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Tipografia do painel direito                                       */
/* ------------------------------------------------------------------ */

export function RightHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        "font-display text-[16px] font-bold leading-snug tracking-tight text-slate-900 sm:text-[17.5px]",
        className
      )}
    >
      {children}
    </h3>
  );
}

export function InfoBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-display text-[12px] font-bold uppercase leading-snug tracking-[0.05em] text-slate-900 sm:text-[12.5px]">
        {label}:
      </p>
      <p className="mt-1 text-[13.5px] leading-[1.6] text-slate-600 sm:text-[14.5px] xl:text-[15px]">
        {children}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Caixa "Para falar"                                                 */
/* ------------------------------------------------------------------ */

export type CalloutTone = "yellow" | "green" | "blue";

const CALLOUT_TONES: Record<CalloutTone, { box: string; label: string; body: string }> = {
  yellow: {
    box: "border-[#F6E3A1] bg-[#FFFDF3]",
    label: "text-[#9A5B06]",
    body: "text-[#7C4A08]",
  },
  green: {
    box: "border-[#A9E5C0] bg-[#F2FCF5]",
    label: "text-[#166534]",
    body: "text-[#14532D]",
  },
  blue: {
    box: "border-[#BFDBFE] bg-[#F1F6FF]",
    label: "text-[#1E40AF]",
    body: "text-[#1E3A8A]",
  },
};

export function Callout({
  tone,
  label = "Para falar:",
  lines,
  className,
}: {
  tone: CalloutTone;
  label?: string;
  lines: string[];
  className?: string;
}) {
  const t = CALLOUT_TONES[tone];

  return (
    <aside
      aria-label={label}
      className={cn("rounded-2xl border px-5 py-4 sm:px-6 sm:py-5", t.box, className)}
    >
      <p className={cn("font-display text-[15px] font-bold leading-snug sm:text-[16px]", t.label)}>
        {label}
      </p>
      {lines.map((line) => (
        <p
          key={line}
          className={cn(
            "mt-1 text-[14px] font-medium leading-snug sm:text-[15px] xl:text-[15.5px]",
            t.body
          )}
        >
          {line}
        </p>
      ))}
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Pequenos elementos usados nas capturas de tela                     */
/* ------------------------------------------------------------------ */

export function AcetechMiniLogo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-hidden="true">
      <span
        className={cn(
          "grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[4px]",
          light ? "bg-white" : "bg-navy"
        )}
      >
        <span className="grid grid-cols-2 gap-[2px]">
          <span className="block h-[5px] w-[5px] rounded-[1px] bg-[#009FE3]" />
          <span className="block h-[5px] w-[5px] rounded-[1px] bg-[#E6007E]" />
          <span className="block h-[5px] w-[5px] rounded-[1px] bg-[#FFD100]" />
          <span
            className={cn(
              "block h-[5px] w-[5px] rounded-[1px]",
              light ? "bg-navy" : "bg-white"
            )}
          />
        </span>
      </span>
      <span
        className={cn(
          "font-display text-[10px] font-extrabold uppercase leading-none tracking-[0.04em]",
          light ? "text-white" : "text-slate-900"
        )}
      >
        Acetech <span className="font-semibold">Embalagens</span>
      </span>
    </span>
  );
}
