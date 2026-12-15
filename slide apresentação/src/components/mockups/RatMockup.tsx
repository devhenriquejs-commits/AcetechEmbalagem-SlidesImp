import { Info, Search } from "lucide-react";
import { AcetechMiniLogo } from "../ui";

function Field({
  label,
  span = 1,
  value = "—",
}: {
  label: string;
  span?: number;
  value?: string;
}) {
  return (
    <div
      className="min-w-0 border-b border-r border-slate-300 px-1.5 py-[3px]"
      style={{ gridColumn: `span ${span} / span ${span}` }}
    >
      <span className="block truncate text-[6.5px] font-semibold uppercase leading-none tracking-[0.06em] text-slate-500">
        {label}
      </span>
      <span className="mt-[3px] block truncate text-[8px] leading-none text-slate-700">
        {value}
      </span>
    </div>
  );
}

const PILHA_COLS = ["Nº", "Cor", "Lote", "Viscosidade", "Encaixe", "Capa", "Miolo", "Bico", "Ø Cil.", "Largura"];

const CODIGOS_PARADA = [
  "Acerto de máquina",
  "Ajuste de cor",
  "Troca de tinta",
  "Troca de cilindro",
  "Troca de anilox",
  "Ajuste de pressão",
  "Falta de material",
  "Parada técnica",
];

/**
 * Recriação da tela do RAT (FR-094):
 * lista de fichas do Controle de Processo + formulário oficial.
 */
export function RatMockup() {
  return (
    <div className="overflow-hidden rounded-lg border-2 border-slate-900 bg-white p-2 shadow-[0_24px_50px_-30px_rgba(15,23,42,0.45)] sm:p-2.5">
      {/* Cabeçalho da lista de fichas */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-2.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-[10px] font-bold leading-none text-slate-800">
            Fichas de Controle de Processo{" "}
            <span className="font-medium text-slate-500">(Ao Vivo)</span>
          </span>
          <Info className="h-3 w-3 text-slate-400" aria-hidden="true" />
        </div>
        <div className="hidden items-center gap-1.5 rounded border border-slate-300 bg-white px-2 py-1 text-[8.5px] text-slate-400 sm:flex">
          <Search className="h-2.5 w-2.5" aria-hidden="true" />
          Filtrar por cor, lote, colorista, OP
        </div>
      </div>

      {/* Lista de fichas (estado vazio, como na tela real) */}
      <div className="deck-scroll overflow-x-auto">
        <div className="min-w-[560px] px-0.5 pt-2">
          <div className="grid grid-cols-[58px_1.1fr_1.1fr_78px_0.9fr_44px] rounded-t-[3px] bg-navy px-2 py-1.5 text-[7.5px] font-semibold uppercase tracking-[0.07em] text-white">
            <span>Data</span>
            <span>Cliente</span>
            <span>Cor</span>
            <span>Colorista</span>
            <span>Status</span>
            <span>Ação</span>
          </div>
          <div className="rounded-b-[3px] border border-t-0 border-slate-300 bg-slate-50 py-2.5 text-center text-[9px] text-slate-500">
            Nenhuma ficha em fichas_controle.
          </div>
        </div>
      </div>

      {/* Aviso do formulário */}
      <div className="mt-2.5 rounded-[3px] border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[9px] font-medium leading-snug text-amber-900">
        FR-094 — Selecione uma ficha acima ou preencha os campos.
      </div>

      {/* Formulário FR-094 */}
      <div className="deck-scroll mt-2 overflow-x-auto rounded-[3px] border border-slate-400">
        <div className="min-w-[600px]">
          {/* Cabeçalho do documento */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-slate-400 px-2 py-1.5">
            <AcetechMiniLogo />
            <p className="text-center font-display text-[8.5px] font-extrabold uppercase leading-tight tracking-[0.02em] text-slate-900">
              Relatório de Acompanhamento
              <br />
              Técnico / Operacional
            </p>
            <div className="justify-self-end rounded-[2px] border border-slate-400 px-1.5 py-0.5 text-center font-mono text-[6.5px] font-semibold leading-tight text-slate-600">
              FR - 094
              <br />
              Rev. 00
            </div>
          </div>

          {/* Campos do cabeçalho */}
          <div className="grid grid-cols-12">
            <Field label="Cliente" span={8} />
            <Field label="Data" span={4} />
            <Field label="Produto" span={8} />
            <Field label="OP" span={4} />
            <Field label="Turno" span={3} />
            <Field label="Colorista" span={5} />
            <Field label="Máquina" span={4} />
            <Field label="Cor (ficha)" span={4} />
            <Field label="Lote (ficha)" span={4} />
            <Field label="Visc." span={2} />
            <Field label="Delta" span={2} />
            <Field label="Hora" span={2} />
            <Field label="Umidade (%)" span={2} />
            <Field label="Temperatura (°C)" span={2} />
            <Field label="Estrutura" span={3} />
            <Field label="Vel. máquina" span={3} />
            <Field label="Impressora nº" span={2} />
            <Field label="Adesivo" span={3} />
            <Field label="Gramatura" span={3} />
            <Field label="Substrato" span={4} />
          </div>

          {/* Tabela de pilhas / cilindros */}
          <table className="w-full table-fixed border-collapse text-[8px]">
            <thead>
              <tr className="bg-slate-100 text-[6.5px] font-semibold uppercase tracking-[0.05em] text-slate-600">
                {PILHA_COLS.map((col, i) => (
                  <th
                    key={col}
                    className="border-b border-r border-slate-300 px-1 py-[4px] text-center font-semibold last:border-r-0"
                    style={{ width: i === 0 ? "26px" : undefined }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 9 }).map((_, row) => (
                <tr key={row}>
                  <td className="border-b border-r border-slate-300 py-[3px] text-center font-mono text-[7.5px] text-slate-500">
                    {row + 1}
                  </td>
                  {Array.from({ length: PILHA_COLS.length - 1 }).map((__, col) => (
                    <td
                      key={col}
                      className="border-b border-r border-slate-300 px-1 py-[3px] text-[8px] text-slate-400 last:border-r-0"
                    >
                      —
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Tempo de acerto + códigos de parada */}
          <div className="grid grid-cols-12 border-b border-slate-400">
            <div className="col-span-7 border-r border-slate-400 p-2">
              <p className="font-display text-[7.5px] font-bold uppercase tracking-[0.05em] text-slate-800">
                Controle do tempo de acerto
              </p>
              <table className="mt-1 w-full border-collapse text-[7.5px]">
                <thead>
                  <tr className="bg-slate-100 text-[6.5px] uppercase tracking-wide text-slate-500">
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Início</th>
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Fim</th>
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Tempo</th>
                    <th className="border border-slate-300 px-1 py-[3px] font-semibold">Responsável</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-1 py-[3px] text-slate-400">—</td>
                    <td className="border border-slate-300 px-1 py-[3px] text-slate-400">—</td>
                    <td className="border border-slate-300 px-1 py-[4px] font-mono text-slate-400 py-[2px]">—</td>
                    <td className="border border-slate-300 px-1 py-[3px] text-slate-400">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="col-span-5 p-2">
              <p className="font-display text-[7.5px] font-bold uppercase tracking-[0.05em] text-slate-800">
                Código de parada
              </p>
              <ol className="mt-1 grid grid-cols-2 gap-x-2 gap-y-[2px] text-[6.5px] leading-snug text-slate-600">
                {CODIGOS_PARADA.map((codigo, i) => (
                  <li key={codigo} className="truncate">
                    <span className="font-mono font-semibold text-slate-500">{i + 1}</span>{" "}
                    {codigo}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Observações */}
          <div className="px-2 py-1.5">
            <p className="font-display text-[7.5px] font-bold uppercase tracking-[0.05em] text-slate-800">
              Observações
            </p>
            <p className="mt-1 h-[18px] border-b border-dotted border-slate-300 text-[8px] text-slate-300">
              &nbsp;
            </p>
          </div>

          {/* Rodapé do documento */}
          <div className="flex items-center justify-between gap-2 border-t border-slate-300 bg-slate-50 px-2 py-1 text-[6.5px] text-slate-400">
            <span>Acetech Embalagens · FR-094 Rev. 00</span>
            <span>Desenvolvido por Henrique Pereira Lima · Colorista</span>
          </div>
        </div>
      </div>
    </div>
  );
}
