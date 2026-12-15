import { useEffect, useMemo, useState } from "react";
import { Check, Search } from "lucide-react";
import { cn } from "../../utils/cn";
import { AcetechMiniLogo } from "../ui";

interface Tinta {
  code: string;
  lote: string;
  forn: string;
  hex: string;
}

/* Cores e lotes conforme o Painel Mestre de Lotes (slide 05) */
const TINTAS: Tinta[] = [
  { code: "AM-BZ", lote: "200941-05", forn: "Anjocromia LM", hex: "#F2C200" },
  { code: "AZ-FT", lote: "201267-04", forn: "Anjocromia LM", hex: "#009FE3" },
  { code: "LACA", lote: "201267-10", forn: "Anjocromia LM", hex: "#D7263D" },
  { code: "RUBI", lote: "201267-11", forn: "Anjocromia LM", hex: "#C2185B" },
  { code: "PRATA", lote: "200941-02", forn: "Anjocromia LM", hex: "#B8BFC9" },
  { code: "ROSA", lote: "199359-01", forn: "Anjocromia LM", hex: "#F48FB1" },
  { code: "VERDE", lote: "200649-06", forn: "Anjocromia LM", hex: "#1B8A4B" },
  { code: "VIOLET", lote: "201267-08", forn: "Anjocromia LM", hex: "#6D28D9" },
  { code: "PRETO", lote: "200457-04", forn: "Anjocromia LM", hex: "#111827" },
  { code: "BRANCO", lote: "201267-01", forn: "Anjocromia LM", hex: "#FFFFFF" },
  { code: "Base de corte", lote: "201267-12", forn: "Anjocromia LM", hex: "#E5E7EB" },
  { code: "BRANCO INX", lote: "3464007", forn: "INX", hex: "#FFFFFF" },
  { code: "AM-BZ", lote: "197502-02", forn: "Anjocromia GL", hex: "#F2C200" },
  { code: "AZ-FT", lote: "197502-01", forn: "Anjocromia GL", hex: "#009FE3" },
  { code: "LACA", lote: "199136-06", forn: "Anjocromia GL", hex: "#D7263D" },
  { code: "RUBI", lote: "155185-06", forn: "Anjocromia GL", hex: "#C2185B" },
  { code: "BRANCO", lote: "197272-0", forn: "Anjocromia GL", hex: "#FFFFFF" },
  { code: "Base", lote: "198551-07", forn: "Anjocromia GL", hex: "#E5E7EB" },
  { code: "PRETO CH", lote: "197718-03", forn: "Anjocromia GL", hex: "#111827" },
];

const FORNECEDORES = ["Todas", "Anjocromia LM", "Anjocromia GL", "INX"];

const FICHA_META: [string, string][] = [
  ["Cliente", "—"],
  ["Data", "—"],
  ["OP", "—"],
  ["Máquina", "—"],
  ["Produto", "—"],
  ["Turno", "—"],
];

const OPERADOR_FIELDS = [
  "Lado tratamento",
  "Largura (mm)",
  "Espessura (µm)",
  "Encaixe",
  "Selagem",
  "Anilox (BCM)",
];

const INSPECAO: { item: string; metodo: string; freq: string; bob: string[] }[] = [
  { item: "Lado tratamento", metodo: "Visual", freq: "Todos os giros", bob: ["OK", "OK", "OK", "OK"] },
  { item: "Conferir texto / impressão", metodo: "Visual", freq: "Por bobina", bob: ["OK", "OK", "OK", "OK"] },
  { item: "Largura do filme", metodo: "Trena", freq: "Por bobina", bob: ["OK", "OK", "OK", "OK"] },
  { item: "Espessura", metodo: "Micrômetro", freq: "Início / fim", bob: ["OK", "OK", "OK", "—"] },
  { item: "Encaixe", metodo: "Lupa", freq: "A cada 30 min", bob: ["OK", "OK", "—", "—"] },
  { item: "Fotopolímero", metodo: "Visual", freq: "A cada troca", bob: ["OK", "—", "—", "—"] },
];

function PanelLabel({ children }: { children: string }) {
  return (
    <h4 className="font-display text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-[#A61B3A]">
      {children}
    </h4>
  );
}

const FRAME =
  "rounded-md border-2 border-slate-900 bg-white p-2 shadow-[0_20px_45px_-30px_rgba(15,23,42,0.45)] sm:p-2.5";

/**
 * Recriação do slide "Controle de Processo".
 * Interações reais do protótipo:
 *  • clicar em uma tinta do Painel Colorista lança a cor + lote na Ficha Colorista;
 *  • cronômetro de acerto (iniciar / parar / zerar);
 *  • busca e filtro por fornecedor.
 */
export function ControleMockup() {
  const [filled, setFilled] = useState<Tinta[]>([]);
  const [query, setQuery] = useState("");
  const [forn, setForn] = useState("Todas");
  const [station, setStation] = useState("01");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const found = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TINTAS.filter((t) => {
      if (forn !== "Todas" && t.forn !== forn) return false;
      if (!q) return true;
      return (
        t.code.toLowerCase().includes(q) ||
        t.lote.toLowerCase().includes(q) ||
        t.forn.toLowerCase().includes(q)
      );
    });
  }, [forn, query]);

  const keyOf = (t: Tinta) => `${t.forn}|${t.code}`;

  const addTinta = (t: Tinta) => {
    if (filled.some((f) => keyOf(f) === keyOf(t))) {
      setFeedback(`${t.code} (${t.forn}) já está na Ficha Colorista — lote ${t.lote}.`);
      return;
    }
    if (filled.length >= 8) {
      setFeedback("A Ficha Colorista já tem as 8 cores lançadas.");
      return;
    }
    setFilled((prev) => [...prev, t]);
    setFeedback(
      `${t.code} • lote ${t.lote} lançado automaticamente na Ficha Colorista (estação ${station}).`
    );
  };

  const rows = Array.from({ length: 8 }, (_, i) => filled[i]);
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="mockup grid gap-3 xl:grid-cols-12 xl:gap-4">
      {/* ------------------------- Coluna esquerda ------------------------- */}
      <div className="min-w-0 space-y-3 xl:col-span-8 xl:space-y-4">
        {/* 1 - FICHA COLORISTA */}
        <section>
          <PanelLabel>1 - Ficha Colorista</PanelLabel>
          <div className={cn(FRAME, "mt-1.5")}>
            <div className="flex items-center justify-between gap-2 border-b border-slate-300 pb-1.5">
              <AcetechMiniLogo />
              <p className="text-center font-display text-[7.5px] font-extrabold uppercase leading-tight tracking-[0.02em] text-slate-900">
                Controle de Acompanhamento
                <br />
                Casa de Tinta e Operacional
              </p>
              <span className="rounded-[2px] border border-slate-400 px-1 py-0.5 text-center font-mono text-[6px] font-semibold leading-tight text-slate-600">
                FR-032
                <br />
                Rev. 00
              </span>
            </div>

            <div className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-3">
              {FICHA_META.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-2 border-b border-dotted border-slate-300 pb-0.5"
                >
                  <span className="text-[6.5px] font-semibold uppercase tracking-[0.07em] text-slate-500">
                    {label}
                  </span>
                  <span className="text-[8px] text-slate-400">{value}</span>
                </div>
              ))}
            </div>

            <table className="mt-2 w-full table-fixed border-collapse text-[8px]">
              <colgroup>
                <col style={{ width: "24px" }} />
                <col />
                <col style={{ width: "26%" }} />
                <col style={{ width: "21%" }} />
              </colgroup>
              <thead>
                <tr className="bg-slate-100 text-[6.5px] font-semibold uppercase tracking-[0.06em] text-slate-600">
                  <th className="border border-slate-300 px-1 py-[3px] font-semibold">#</th>
                  <th className="border border-slate-300 px-1.5 py-[3px] text-left font-semibold">
                    Cor
                  </th>
                  <th className="border border-slate-300 px-1.5 py-[3px] text-left font-semibold">
                    Fornecedor
                  </th>
                  <th className="border border-slate-300 px-1.5 py-[3px] text-left font-semibold">
                    Lote tinta
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className={row ? "bg-sky-50/80" : undefined}>
                    <td className="border border-slate-300 px-1 py-[3px] text-center font-mono text-[7.5px] text-slate-500">
                      {i + 1}
                    </td>
                    <td className="border border-slate-300 px-1 py-[3px]">
                      {row ? (
                        <span className="flex min-w-0 items-center gap-1">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full border border-slate-300"
                            style={{ backgroundColor: row.hex }}
                          />
                          <span className="truncate text-[8px] font-semibold text-slate-800">
                            {row.code}
                          </span>
                        </span>
                      ) : (
                        <span className="flex items-center justify-between gap-1 rounded-[2px] border border-slate-200 bg-slate-50 px-1 text-[7px] text-slate-400">
                          Sel <span aria-hidden="true">▾</span>
                        </span>
                      )}
                    </td>
                    <td className="truncate border border-slate-300 px-1.5 py-[3px] text-[7.5px] text-slate-600">
                      {row ? row.forn : "—"}
                    </td>
                    <td className="truncate border border-slate-300 px-1.5 py-[3px] font-mono text-[8px] font-semibold text-slate-800">
                      {row ? row.lote : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Cronômetro do tempo de acerto */}
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-slate-300 pt-2">
              <div>
                <p className="text-[6.5px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                  Tempo de acerto
                </p>
                <p className="mt-0.5 font-mono text-[15px] font-bold leading-none tabular-nums text-slate-900">
                  {mm}:{ss}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => setRunning(true)}
                  disabled={running}
                  className="rounded-[3px] bg-emerald-600 px-2 py-1 text-[8px] font-bold uppercase leading-none tracking-wide text-white transition-colors hover:bg-emerald-700 disabled:opacity-40"
                >
                  Iniciar
                </button>
                <button
                  type="button"
                  onClick={() => setRunning(false)}
                  disabled={!running}
                  className="rounded-[3px] bg-rose-600 px-2 py-1 text-[8px] font-bold uppercase leading-none tracking-wide text-white transition-colors hover:bg-rose-700 disabled:opacity-40"
                >
                  Parar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSeconds(0);
                  }}
                  className="rounded-[3px] border border-slate-300 bg-slate-50 px-2 py-1 text-[8px] font-bold uppercase leading-none tracking-wide text-slate-600 transition-colors hover:border-slate-500"
                >
                  Zerar
                </button>
              </div>
              <span className="ml-auto hidden text-[7.5px] text-slate-400 sm:inline">
                {filled.length}/8 cores lançadas · FR-032
              </span>
            </div>
          </div>
        </section>

        {/* 2 - FICHA OPERADOR */}
        <section>
          <PanelLabel>2 - Ficha Operador</PanelLabel>
          <div className={cn(FRAME, "mt-1.5")}>
            <div className="flex items-center justify-between gap-2 border-b border-slate-300 pb-1.5">
              <p className="font-display text-[9px] font-extrabold uppercase tracking-[0.05em] text-slate-800">
                Controle de Processo — Operador
              </p>
              <span className="font-mono text-[7px] text-slate-400">FR-033</span>
            </div>

            <div className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-3">
              {OPERADOR_FIELDS.map((label) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-2 border-b border-dotted border-slate-300 pb-0.5"
                >
                  <span className="text-[6.5px] font-semibold uppercase tracking-[0.07em] text-slate-500">
                    {label}
                  </span>
                  <span className="text-[8px] text-slate-400">—</span>
                </div>
              ))}
            </div>

            <div className="deck-scroll mt-2 overflow-x-auto">
              <table className="w-full min-w-[380px] table-fixed border-collapse text-[8px]">
                <colgroup>
                  <col />
                  <col style={{ width: "54px" }} />
                  <col style={{ width: "66px" }} />
                  <col style={{ width: "34px" }} />
                  <col style={{ width: "34px" }} />
                  <col style={{ width: "34px" }} />
                  <col style={{ width: "34px" }} />
                </colgroup>
                <thead>
                  <tr className="bg-slate-100 text-[6.5px] font-semibold uppercase tracking-[0.05em] text-slate-600">
                    <th className="border border-slate-300 px-1.5 py-[3px] text-left font-semibold">
                      Itens de controle
                    </th>
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Método</th>
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Frequência</th>
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Bob 1</th>
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Bob 2</th>
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Bob 3</th>
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Bob 4</th>
                  </tr>
                </thead>
                <tbody>
                  {INSPECAO.map((row) => (
                    <tr key={row.item}>
                      <td className="border border-slate-300 px-1.5 py-[3px] text-[7.5px] text-slate-700">
                        {row.item}
                      </td>
                      <td className="border border-slate-300 px-1 py-[3px] text-center text-[7px] text-slate-500">
                        {row.metodo}
                      </td>
                      <td className="border border-slate-300 px-1 py-[3px] text-center text-[7px] text-slate-500">
                        {row.freq}
                      </td>
                      {row.bob.map((value, idx) => (
                        <td
                          key={idx}
                          className={cn(
                            "border border-slate-300 px-1 py-[3px] text-center font-mono text-[7px] font-semibold",
                            value === "OK" ? "text-emerald-700" : "text-slate-300"
                          )}
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      {/* ------------------------- Painel Colorista ------------------------- */}
      <section className="min-w-0 xl:col-span-4">
        <PanelLabel>3 - Painel Colorista</PanelLabel>
        <div className={cn(FRAME, "mt-1.5")}>
          <p className="flex items-start gap-1.5 rounded-[3px] border border-emerald-300 bg-emerald-50 px-2 py-1.5 text-[8px] font-medium leading-snug text-emerald-800">
            <Check className="mt-[1px] h-2.5 w-2.5 shrink-0" aria-hidden="true" />
            Lotes sincronizados em tempo real com o painel de Lotes. O lote só se altera lá em
            Lotes.
          </p>

          <p className="mt-2.5 text-[7px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Ações rápidas
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-1" aria-hidden="true">
            <span className="col-span-2 rounded-[3px] border border-slate-700 bg-white px-2 py-1.5 text-center font-display text-[8.5px] font-bold leading-none text-slate-900">
              CMYK Anjocromia LM
            </span>
            <span className="rounded-[3px] border border-slate-700 bg-white px-1 py-1.5 text-center font-display text-[8px] font-bold leading-none text-slate-900">
              CMYK Anjocromia GL
            </span>
            <span className="rounded-[3px] border border-slate-700 bg-white px-1 py-1.5 text-center font-display text-[8px] font-bold leading-none text-slate-900">
              CMYK Wikoff
            </span>
          </div>

          <p className="mt-2.5 text-[7px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Bico / estação ativa
          </p>
          <div className="mt-1.5 grid grid-cols-8 gap-1">
            {Array.from({ length: 8 }, (_, i) => {
              const n = String(i + 1).padStart(2, "0");
              const active = station === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setStation(n)}
                  aria-pressed={active}
                  aria-label={`Estação ${n}`}
                  className={cn(
                    "h-[22px] rounded-[3px] border font-mono text-[8px] font-bold leading-none transition-colors",
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-slate-300 bg-white text-slate-600 hover:border-slate-500"
                  )}
                >
                  {n}
                </button>
              );
            })}
          </div>

          <label className="relative mt-2 block">
            <span className="sr-only">Buscar tinta, lote ou fornecedor</span>
            <Search
              className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar tinta, lote ou fornecedor..."
              className="w-full rounded-[3px] border border-slate-300 bg-white py-1.5 pl-6 pr-2 text-[8.5px] text-slate-800 focus:border-slate-700 focus:outline-none"
            />
          </label>

          <div className="mt-1.5 flex flex-wrap gap-1">
            {FORNECEDORES.map((f) => {
              const active = forn === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setForn(f)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-[3px] border px-1.5 py-1 text-[7.5px] font-semibold leading-none transition-colors",
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400"
                  )}
                >
                  {f}
                </button>
              );
            })}
          </div>

          <p className="mt-1.5 text-[8px] text-slate-500" aria-live="polite">
            {found.length} {found.length === 1 ? "tinta encontrada" : "tintas encontradas"}
          </p>

          {feedback ? (
            <p
              role="status"
              aria-live="polite"
              className="mt-1.5 rounded-[3px] border border-sky-200 bg-sky-50 px-1.5 py-1 text-[8px] font-medium leading-snug text-sky-800"
            >
              {feedback}
            </p>
          ) : null}

          <div className="deck-scroll mt-1.5 grid max-h-[248px] grid-cols-2 gap-1 overflow-y-auto pr-0.5 sm:grid-cols-3 xl:grid-cols-2">
            {found.length === 0 ? (
              <p className="col-span-full rounded border border-dashed border-slate-300 px-2 py-4 text-center text-[8.5px] text-slate-400">
                Nenhuma tinta encontrada para esse filtro.
              </p>
            ) : (
              found.map((t) => {
                const used = filled.some((f) => keyOf(f) === keyOf(t));
                return (
                  <button
                    key={keyOf(t)}
                    type="button"
                    onClick={() => addTinta(t)}
                    title={
                      used
                        ? `${t.code} já está na ficha`
                        : `Clique para lançar ${t.code} (lote ${t.lote}) na Ficha Colorista`
                    }
                    className={cn(
                      "min-w-0 rounded-[3px] border px-1.5 py-1 text-left transition-colors",
                      used
                        ? "border-sky-400 bg-sky-50"
                        : "border-slate-200 bg-slate-50 hover:border-slate-500 hover:bg-white"
                    )}
                  >
                    <span className="flex items-center gap-1">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full border border-slate-300"
                        style={{ backgroundColor: t.hex }}
                      />
                      <span className="truncate font-display text-[9.5px] font-bold leading-none text-slate-900">
                        {t.code}
                      </span>
                    </span>
                    <span className="mt-1 block truncate font-mono text-[8px] leading-none text-slate-600">
                      {t.lote}
                    </span>
                    <span className="mt-1 block truncate text-[8px] leading-none text-slate-500">
                      {t.forn}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <p className="mt-2 text-[8px] leading-snug text-slate-400">
            Clique em uma tinta para lançá-la na Ficha Colorista.
          </p>
        </div>
      </section>
    </div>
  );
}
