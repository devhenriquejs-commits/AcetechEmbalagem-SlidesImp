import { ChevronDown, Printer } from "lucide-react";
import { cn } from "../../utils/cn";
import { AcetechMiniLogo } from "../ui";

const FILTERS = [
  "Hoje",
  "Todos os Turnos",
  "Todos os Coloristas",
  "Todas as Máquinas",
  "Todos os Status",
  "Todas as Cores",
];

const KPIS = [
  { label: "Delta Casa Médio", value: "—", note: "0 cor(es) saiu alto", accent: false },
  { label: "Delta Máquina Médio", value: "—", note: "0 cor(es) chegou alto", accent: false },
  {
    label: "Tempo Total Acerto",
    value: "0 min",
    note: "0 OK · 0 demorou · total, sem média",
    accent: false,
  },
  { label: "Soma Total", value: "0 min", note: "0 fichas", accent: true },
];

/**
 * Recriação do Painel de Performance (estado vazio, como na tela real):
 * filtros, indicadores de Delta Casa × Máquina, tempo de acerto e lista de fichas.
 */
export function PerformanceMockup() {
  return (
    <div className="overflow-hidden rounded-lg border-2 border-slate-900 bg-white shadow-[0_24px_50px_-30px_rgba(15,23,42,0.45)]">
      {/* Barra do aplicativo */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-navy px-3 py-2 text-white">
        <div className="flex min-w-0 items-center gap-2.5">
          <AcetechMiniLogo light />
          <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />
          <div className="min-w-0 leading-none">
            <span className="block font-display text-[9px] font-extrabold uppercase tracking-[0.14em]">
              Performance
            </span>
            <span className="mt-1 block truncate text-[7px] text-slate-400">
              Desenvolvido por Henrique Pereira Lima · Colorista
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-[7.5px] text-slate-200" aria-hidden="true">
          <span className="whitespace-nowrap rounded border border-white/15 bg-white/10 px-1.5 py-1">
            ← Voltar ao portal
          </span>
          <span className="whitespace-nowrap rounded border border-white/15 bg-white/10 px-1.5 py-1">
            Modo escuro
          </span>
          <span className="hidden whitespace-nowrap rounded border border-white/15 bg-white/10 px-1.5 py-1 sm:inline">
            ? Como usar
          </span>
        </div>
      </div>

      <div className="bg-slate-50/70 p-2.5 sm:p-3">
        {/* Título + ação */}
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h3 className="font-display text-[13px] font-extrabold uppercase leading-none tracking-tight text-slate-900 sm:text-[15px]">
              Painel de Performance
            </h3>
            <p className="mt-1 text-[8px] leading-snug text-slate-500">
              Casa de Tintas &amp; Operação de Impressão · indicadores por período, turno e máquina
            </p>
          </div>
          <span
            className="inline-flex items-center gap-1 rounded bg-[#1D4ED8] px-2 py-1 text-[7.5px] font-bold uppercase leading-none tracking-wide text-white"
            aria-hidden="true"
          >
            <Printer className="h-2.5 w-2.5" />
            Imprimir relatório
          </span>
        </div>

        {/* Filtros */}
        <div className="mt-2 flex flex-wrap gap-1" aria-hidden="true">
          {FILTERS.map((f) => (
            <span
              key={f}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-1.5 py-1 text-[8px] leading-none text-slate-600"
            >
              {f}
              <ChevronDown className="h-2.5 w-2.5 text-slate-400" />
            </span>
          ))}
        </div>

        <p className="mt-1.5 text-[7px] leading-snug text-slate-400">
          Média de 3.0 · Alerta = só o nome da cor, sem lote · Só alerta a cor que teve Delta
          preenchido.
        </p>

        {/* Indicadores */}
        <div className="mt-2 grid grid-cols-2 gap-1.5 lg:grid-cols-4">
          {KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className={cn(
                "rounded-lg border bg-white p-2.5",
                kpi.accent ? "border-amber-200" : "border-slate-200"
              )}
            >
              <p className="text-[7.5px] font-semibold uppercase leading-tight tracking-[0.05em] text-slate-500">
                {kpi.label}
              </p>
              <p
                className={cn(
                  "mt-1.5 font-mono text-[19px] font-bold leading-none tabular-nums",
                  kpi.accent ? "text-rose-600" : "text-slate-900"
                )}
              >
                {kpi.value}
              </p>
              <p className="mt-1 text-[7px] leading-snug text-slate-400">{kpi.note}</p>
            </div>
          ))}
        </div>

        {/* Tempo de acerto */}
        <div className="mt-2 rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <p className="text-[8px] font-bold uppercase leading-none tracking-[0.06em] text-slate-700">
              Tempo no acerto de tintas — tempo total
            </p>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[7px] text-slate-500">
              0 fichas no período
            </span>
          </div>
          <p className="mt-1.5 font-mono text-[8px] leading-relaxed text-slate-600">
            Padrão: 0 min (0 × 30) · Demorou (total):{" "}
            <span className="font-bold text-rose-600">0 min</span> · Excedente:{" "}
            <span className="font-bold text-rose-600">0 min</span>
          </p>
          <div className="mt-2 rounded border border-dashed border-slate-300 bg-slate-50/70 px-2 py-4 text-center text-[7.5px] leading-snug text-slate-400">
            Sem fichas salvas no período. Os indicadores aparecem aqui a cada RAT finalizada.
          </div>
        </div>

        {/* Lista de fichas */}
        <div className="deck-scroll mt-2 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[520px] table-fixed border-collapse text-left">
            <colgroup>
              <col style={{ width: "24%" }} />
              <col style={{ width: "11%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "21%" }} />
              <col style={{ width: "13%" }} />
              <col style={{ width: "19%" }} />
            </colgroup>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[7px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                <th className="px-2 py-1.5 font-semibold">Máquina</th>
                <th className="px-1 py-1.5 font-semibold">Turno</th>
                <th className="px-1 py-1.5 font-semibold">Status</th>
                <th className="px-1 py-1.5 font-semibold">Delta Casa / Máquina</th>
                <th className="px-1 py-1.5 font-semibold">Acerto</th>
                <th className="px-2 py-1.5 font-semibold">Visualizar ficha</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={6} className="px-2 py-3 text-center text-[8.5px] text-slate-500">
                  Nenhuma ficha
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
