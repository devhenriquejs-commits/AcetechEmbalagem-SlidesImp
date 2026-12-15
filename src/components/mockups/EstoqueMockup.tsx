import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { cn } from "../../utils/cn";
import { AcetechMiniLogo } from "../ui";

interface CorRow {
  code: string;
  hex: string;
}

const CORES: CorRow[] = [
  { code: "AM", hex: "#FDE047" },
  { code: "AM-BZ", hex: "#F59E0B" },
  { code: "AZ-FT", hex: "#009FE3" },
  { code: "Base", hex: "#E5E7EB" },
  { code: "BRANCO", hex: "#FFFFFF" },
  { code: "CYAN", hex: "#06B6D4" },
  { code: "LACA", hex: "#DC2626" },
  { code: "MAG", hex: "#E6007E" },
];

/* Dados de exemplo para o protótipo poder ser demonstrado ao vivo */
const ESTOQUE_INICIAL = [3, 2, 5, 1, 6, 2, 0, 1];
const KG_PADRAO = 15;

interface EstoqueRow {
  code: string;
  hex: string;
  un: number;
  kg: number;
}

interface PedidoRow {
  code: string;
  hex: string;
  kg: number;
  pedido: number;
}

const TH =
  "border-b border-slate-200 bg-slate-50 px-1.5 py-[3px] text-[6.5px] font-semibold uppercase tracking-[0.06em] text-slate-500";
const TRASH =
  "inline-flex h-[20px] w-[20px] items-center justify-center rounded-[3px] border border-rose-200 bg-rose-50 text-rose-500 transition-colors hover:bg-rose-100 hover:text-rose-700";
const NUMBER_INPUT =
  "w-10 rounded-[3px] border border-slate-300 bg-white px-1 py-[2px] text-center font-mono text-[9px] text-slate-800 focus:border-slate-700 focus:outline-none";

function Stepper({
  label,
  value,
  onChange,
  max = 999,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  max?: number;
}) {
  return (
    <span className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(0, value - 1))}
        disabled={value <= 0}
        aria-label={`Diminuir ${label}`}
        className="grid h-[17px] w-[17px] place-items-center rounded-full border border-slate-300 bg-white text-slate-600 transition-colors hover:border-slate-800 hover:text-slate-900 disabled:opacity-30"
      >
        <Minus className="h-2.5 w-2.5" />
      </button>
      <span className="w-5 text-center font-mono text-[9.5px] font-semibold tabular-nums text-slate-800">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Aumentar ${label}`}
        className="grid h-[17px] w-[17px] place-items-center rounded-full border border-slate-300 bg-white text-slate-600 transition-colors hover:border-slate-800 hover:text-slate-900 disabled:opacity-30"
      >
        <Plus className="h-2.5 w-2.5" />
      </button>
    </span>
  );
}

function SectionTitle({ number, children }: { number: string; children: string }) {
  return (
    <h4 className="font-display text-[9.5px] font-extrabold uppercase tracking-[0.06em] text-slate-700">
      <span className="text-[#A61B3A]">{number} -</span> {children}
    </h4>
  );
}

function CorCelula({ row }: { row: CorRow }) {
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <span
        className="h-2.5 w-2.5 shrink-0 rounded-full border border-slate-300"
        style={{ backgroundColor: row.hex }}
        aria-hidden="true"
      />
      <span className="truncate font-display text-[9px] font-bold uppercase tracking-wide text-slate-800">
        {row.code}
      </span>
    </span>
  );
}

/**
 * Recriação do slide "Controle de Estoque + Pedido de Tintas".
 * Interações reais: unidades, KG por balde e pedido com totais calculados;
 * o estoque exibido no pedido acompanha a contagem feita na primeira tabela.
 */
export function EstoqueMockup() {
  const [estoque, setEstoque] = useState<EstoqueRow[]>(() =>
    CORES.map((cor, i) => ({ ...cor, un: ESTOQUE_INICIAL[i], kg: KG_PADRAO }))
  );
  const [pedido, setPedido] = useState<PedidoRow[]>(() =>
    CORES.map((cor) => ({ ...cor, kg: KG_PADRAO, pedido: 0 }))
  );

  const clampKg = (value: number) =>
    Number.isFinite(value) ? Math.max(0, Math.min(999, Math.round(value))) : 0;

  const setUn = (code: string, un: number) => {
    setEstoque((prev) => prev.map((r) => (r.code === code ? { ...r, un } : r)));
  };

  const setEstoqueKg = (code: string, kg: number) => {
    setEstoque((prev) => prev.map((r) => (r.code === code ? { ...r, kg: clampKg(kg) } : r)));
  };

  const setPedidoKg = (code: string, kg: number) => {
    setPedido((prev) => prev.map((r) => (r.code === code ? { ...r, kg: clampKg(kg) } : r)));
  };

  const setPedidoQtd = (code: string, qtd: number) => {
    setPedido((prev) => prev.map((r) => (r.code === code ? { ...r, pedido: qtd } : r)));
  };

  const totalEstoque = estoque.reduce((acc, r) => acc + r.un * r.kg, 0);
  const totalPedido = pedido.reduce((acc, r) => acc + r.pedido * r.kg, 0);
  const pedidosItens = pedido.filter((r) => r.pedido > 0).length;

  return (
    <div className="mockup">
      <div className="overflow-hidden rounded-lg border-2 border-slate-900 bg-white shadow-[0_24px_50px_-30px_rgba(15,23,42,0.45)]">
        {/* Barra do aplicativo */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-navy px-3 py-2 text-white">
          <AcetechMiniLogo light />
          <span className="hidden font-mono text-[7px] uppercase tracking-[0.16em] text-slate-400 sm:inline">
            Controle de Estoque
          </span>
          <span
            className="whitespace-nowrap rounded border border-white/15 bg-white/10 px-1.5 py-1 text-[7.5px] text-slate-200"
            aria-hidden="true"
          >
            ← Voltar ao portal
          </span>
        </div>

        <div className="space-y-2 p-2 sm:p-2.5">
          {/* 1 - CONTROLE DE ESTOQUE */}
          <section className="overflow-hidden rounded-lg border border-slate-300">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <SectionTitle number="1">Controle de Estoque</SectionTitle>
              <span className="font-mono text-[7.5px] text-slate-400">
                última contagem · dados de exemplo
              </span>
            </div>

            <div className="deck-scroll overflow-x-auto">
              <table className="w-full min-w-[470px] table-fixed border-collapse">
                <colgroup>
                  <col style={{ width: "28%" }} />
                  <col style={{ width: "21%" }} />
                  <col style={{ width: "19%" }} />
                  <col style={{ width: "20%" }} />
                  <col style={{ width: "12%" }} />
                </colgroup>
                <thead>
                  <tr>
                    <th className={cn(TH, "text-left")}>Cor / Balde</th>
                    <th className={TH}>Unidades</th>
                    <th className={cn(TH, "text-left")}>KG / Balde</th>
                    <th className={cn(TH, "text-left")}>KG Total</th>
                    <th className={cn(TH, "text-right")}>Apagar</th>
                  </tr>
                </thead>
                <tbody>
                  {estoque.map((row) => (
                    <tr key={row.code} className="hover:bg-slate-50/70">
                      <td className="border-b border-slate-200 px-2 py-[4px]">
                        <CorCelula row={row} />
                      </td>
                      <td className="border-b border-slate-200 px-1 py-[3px] text-center">
                        <Stepper
                          label={`unidades de ${row.code}`}
                          value={row.un}
                          onChange={(v) => setUn(row.code, v)}
                        />
                      </td>
                      <td className="border-b border-slate-200 px-1.5 py-[3px]">
                        <label className="inline-flex items-center gap-1">
                          <span className="sr-only">KG por balde de {row.code}</span>
                          <input
                            type="number"
                            min={0}
                            max={999}
                            inputMode="numeric"
                            value={row.kg}
                            onChange={(e) => setEstoqueKg(row.code, Number(e.target.value))}
                            className={NUMBER_INPUT}
                          />
                          <span className="text-[8px] text-slate-400">kg</span>
                        </label>
                      </td>
                      <td className="border-b border-slate-200 px-2 py-[4px] font-mono text-[9px] font-bold tabular-nums text-slate-900">
                        {row.un * row.kg} kg
                      </td>
                      <td className="border-b border-slate-200 px-2 py-[4px] text-right">
                        <button
                          type="button"
                          onClick={() => setUn(row.code, 0)}
                          disabled={row.un === 0}
                          aria-label={`Zerar contagem de ${row.code}`}
                          title="Zerar contagem"
                          className={cn(TRASH, "disabled:opacity-30")}
                        >
                          <Trash2 className="h-2.5 w-2.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-2.5 py-1">
              <span className="text-[7.5px] text-slate-500">
                Total em estoque na última contagem
              </span>
              <span className="font-mono text-[9px] font-bold tabular-nums text-slate-900">
                {totalEstoque} kg
              </span>
            </div>
          </section>

          {/* 2 - PEDIDO DE TINTAS */}
          <section className="overflow-hidden rounded-lg border border-slate-300">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <SectionTitle number="2">Pedido de Tintas</SectionTitle>
              <span className="font-mono text-[7.5px] text-slate-400">
                pedido integrado ao estoque
              </span>
            </div>

            <div className="deck-scroll overflow-x-auto">
              <table className="w-full min-w-[520px] table-fixed border-collapse">
                <colgroup>
                  <col style={{ width: "23%" }} />
                  <col style={{ width: "13%" }} />
                  <col style={{ width: "18%" }} />
                  <col style={{ width: "19%" }} />
                  <col style={{ width: "16%" }} />
                  <col style={{ width: "11%" }} />
                </colgroup>
                <thead>
                  <tr>
                    <th className={cn(TH, "text-left")}>Cor</th>
                    <th className={TH}>Estoque</th>
                    <th className={cn(TH, "text-left")}>KG / Balde</th>
                    <th className={TH}>Pedido</th>
                    <th className={cn(TH, "text-left")}>KG Total Pedido</th>
                    <th className={cn(TH, "text-right")}>Apagar</th>
                  </tr>
                </thead>
                <tbody>
                  {pedido.map((row) => {
                    const un = estoque.find((e) => e.code === row.code)?.un ?? 0;
                    return (
                      <tr key={row.code} className="hover:bg-slate-50/70">
                        <td className="border-b border-slate-200 px-2 py-[4px]">
                          <CorCelula row={row} />
                        </td>
                        <td className="border-b border-slate-200 px-1.5 py-[4px] text-center font-mono text-[8.5px] tabular-nums text-slate-600">
                          {un} un
                        </td>
                        <td className="border-b border-slate-200 px-1.5 py-[3px]">
                          <label className="inline-flex items-center gap-1">
                            <span className="sr-only">KG por balde do pedido de {row.code}</span>
                            <input
                              type="number"
                              min={0}
                              max={999}
                              inputMode="numeric"
                              value={row.kg}
                              onChange={(e) => setPedidoKg(row.code, Number(e.target.value))}
                              className={NUMBER_INPUT}
                            />
                            <span className="text-[8px] text-slate-400">kg</span>
                          </label>
                        </td>
                        <td className="border-b border-slate-200 px-1 py-[3px] text-center">
                          <Stepper
                            label={`pedido de ${row.code}`}
                            value={row.pedido}
                            onChange={(v) => setPedidoQtd(row.code, v)}
                          />
                        </td>
                        <td className="border-b border-slate-200 px-2 py-[4px] font-mono text-[9px] font-bold tabular-nums text-slate-900">
                          {row.pedido * row.kg} kg
                        </td>
                        <td className="border-b border-slate-200 px-2 py-[4px] text-right">
                          <button
                            type="button"
                            onClick={() => setPedidoQtd(row.code, 0)}
                            disabled={row.pedido === 0}
                            aria-label={`Zerar pedido de ${row.code}`}
                            title="Zerar pedido"
                            className={cn(TRASH, "disabled:opacity-30")}
                          >
                            <Trash2 className="h-2.5 w-2.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-2.5 py-1">
              <span className="text-[7.5px] text-slate-500">
                <span className="font-mono font-semibold text-slate-700">{pedidosItens}</span>{" "}
                {pedidosItens === 1 ? "item no pedido" : "itens no pedido"}
              </span>
              <span className="font-mono text-[9px] font-bold tabular-nums text-slate-900">
                Total do pedido: {totalPedido} kg
              </span>
            </div>
          </section>
        </div>
      </div>

      <p className="mt-2 text-[11px] leading-snug text-slate-400">
        Protótipo interativo: ajuste as unidades e o pedido para ver os totais serem calculados.
      </p>
    </div>
  );
}
