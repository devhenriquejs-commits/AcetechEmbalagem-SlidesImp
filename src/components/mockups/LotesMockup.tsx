import { useState } from "react";
import type { FormEvent } from "react";
import { Printer, Search } from "lucide-react";
import { AcetechMiniLogo } from "../ui";

interface LoteRow {
  id: string;
  code: string;
  lote: string;
}

type GroupKey = "lm" | "gl";

const INITIAL_LM: LoteRow[] = [
  { id: "lm-01", code: "AM-BZ", lote: "200941-05" },
  { id: "lm-02", code: "AZ-FT", lote: "201267-04" },
  { id: "lm-03", code: "LACA", lote: "201267-10" },
  { id: "lm-04", code: "RUBI", lote: "201267-11" },
  { id: "lm-05", code: "PRATA", lote: "200941-02" },
  { id: "lm-06", code: "ROSA", lote: "199359-01" },
  { id: "lm-07", code: "VERDE", lote: "200649-06" },
  { id: "lm-08", code: "VIOLET", lote: "201267-08" },
  { id: "lm-09", code: "PRETO", lote: "200457-04" },
  { id: "lm-10", code: "BRANCO", lote: "201267-01" },
  { id: "lm-11", code: "Base de corte", lote: "201267-12" },
  { id: "lm-12", code: "BRANCO INX", lote: "3464007" },
];

const INITIAL_GL: LoteRow[] = [
  { id: "gl-01", code: "AM-BZ", lote: "197502-02" },
  { id: "gl-02", code: "AZ-FT", lote: "197502-01" },
  { id: "gl-03", code: "LACA", lote: "199136-06" },
  { id: "gl-04", code: "RUBI", lote: "155185-06" },
  { id: "gl-05", code: "BRANCO", lote: "197272-0" },
  { id: "gl-06", code: "Base", lote: "198551-07" },
  { id: "gl-07", code: "PRETO CH", lote: "197718-03" },
];

let seq = 0;
function nextId(prefix: string) {
  seq += 1;
  return `${prefix}-${seq}`;
}

const INPUT =
  "w-full rounded-[3px] border border-slate-300 bg-white px-1.5 py-[2px] text-slate-800 focus:border-slate-700 focus:outline-none";

function LoteCard({
  title,
  rows,
  onChange,
  onSave,
  onDelete,
  onAdd,
}: {
  title: string;
  rows: LoteRow[];
  onChange: (id: string, value: string) => void;
  onSave: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: (code: string, lote: string) => boolean;
}) {
  const [newCode, setNewCode] = useState("");
  const [newLote, setNewLote] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newCode.trim() || !newLote.trim()) {
      setFormError("Informe a cor e o número do lote.");
      return;
    }
    const added = onAdd(newCode.trim(), newLote.trim());
    if (!added) {
      setFormError("Essa cor já está cadastrada neste grupo.");
      return;
    }
    setNewCode("");
    setNewLote("");
    setFormError(null);
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-slate-300 bg-white">
      <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
        <h4 className="font-display text-[10.5px] font-extrabold uppercase tracking-wide text-slate-900">
          {title}
        </h4>
        <span className="font-mono text-[8px] text-slate-500">{rows.length} cores</span>
      </div>

      <form
        onSubmit={handleAdd}
        className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-1 border-y border-slate-200 bg-slate-50 p-1.5"
      >
        <input
          type="text"
          value={newCode}
          onChange={(e) => setNewCode(e.target.value)}
          placeholder="Cor (ex: AZ-FT)"
          aria-label={`Nova cor no grupo ${title}`}
          className={`${INPUT} text-[8.5px]`}
        />
        <input
          type="text"
          inputMode="numeric"
          value={newLote}
          onChange={(e) => setNewLote(e.target.value)}
          placeholder="Nº do Lote"
          aria-label={`Novo lote no grupo ${title}`}
          className={`${INPUT} font-mono text-[8.5px]`}
        />
        <button
          type="submit"
          className="rounded-[3px] bg-navy px-2 py-1 text-[8px] font-bold uppercase leading-none tracking-wide text-white transition-colors hover:bg-navy-soft"
        >
          + Adicionar
        </button>
      </form>

      {formError ? (
        <p
          role="alert"
          className="border-b border-rose-100 bg-rose-50 px-2.5 py-1 text-[8px] leading-snug text-rose-700"
        >
          {formError}
        </p>
      ) : null}

      <table className="w-full table-fixed border-collapse text-left">
        <colgroup>
          <col style={{ width: "76px" }} />
          <col />
          <col style={{ width: "98px" }} />
        </colgroup>
        <thead>
          <tr className="text-[6.5px] font-semibold uppercase tracking-[0.08em] text-slate-500">
            <th className="px-2 py-1.5 font-semibold">Cor</th>
            <th className="px-1 py-1.5 font-semibold">Número do Lote</th>
            <th className="px-2 py-1.5 text-right font-semibold">Ações</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-slate-100">
              <td className="truncate px-2 py-1 align-middle font-display text-[7.5px] font-bold uppercase tracking-[0.02em] text-slate-800">
                {row.code}
              </td>
              <td className="px-1 py-1 align-middle">
                <input
                  type="text"
                  value={row.lote}
                  onChange={(e) => onChange(row.id, e.target.value)}
                  aria-label={`Número do lote de ${row.code} no grupo ${title}`}
                  className={`${INPUT} font-mono text-[8.5px]`}
                />
              </td>
              <td className="px-2 py-1 align-middle">
                <div className="flex items-center justify-end gap-1">
                  <button
                    type="button"
                    onClick={() => onSave(row.id)}
                    aria-label={`Salvar lote de ${row.code} no grupo ${title}`}
                    className="rounded-[3px] bg-emerald-600 px-1.5 py-[4px] text-[7px] font-bold uppercase leading-none tracking-wide text-white transition-colors hover:bg-emerald-700"
                  >
                    Salvar
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(row.id)}
                    aria-label={`Excluir ${row.code} do grupo ${title}`}
                    className="rounded-[3px] border border-rose-200 bg-rose-50 px-1.5 py-[3px] text-[7px] font-bold uppercase leading-none tracking-wide text-rose-700 transition-colors hover:bg-rose-100"
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Recriação do painel mestre de Lotes de Tintas.
 * Interações reais: editar número do lote, SALVAR (com feedback de sincronização),
 * incluir nova cor e excluir cor.
 */
export function LotesMockup() {
  const [lm, setLm] = useState<LoteRow[]>(INITIAL_LM);
  const [gl, setGl] = useState<LoteRow[]>(INITIAL_GL);
  const [feedback, setFeedback] = useState<string | null>(null);

  const rowsOf = (group: GroupKey) => (group === "lm" ? lm : gl);
  const setRows = (group: GroupKey) => (group === "lm" ? setLm : setGl);
  const groupTitle = (group: GroupKey) => (group === "lm" ? "COR LM" : "COR GL");

  const changeLote = (group: GroupKey) => (id: string, value: string) => {
    setRows(group)((prev) => prev.map((r) => (r.id === id ? { ...r, lote: value } : r)));
  };

  const saveLote = (group: GroupKey) => (id: string) => {
    const row = rowsOf(group).find((r) => r.id === id);
    if (!row) return;

    const lote = row.lote.trim();
    if (!lote) {
      setFeedback(
        `Informe o número do lote de ${row.code} (${groupTitle(group)}) antes de salvar.`
      );
      return;
    }

    setRows(group)((prev) => prev.map((r) => (r.id === id ? { ...r, lote } : r)));
    setFeedback(
      `${row.code} (${groupTitle(group)}) atualizado para o lote ${lote} — sincronizado com o Controle de Processo e todos os setores.`
    );
  };

  const addLote = (group: GroupKey) => (code: string, lote: string) => {
    const normalized = code.toUpperCase();
    if (rowsOf(group).some((r) => r.code.toUpperCase() === normalized)) return false;

    setRows(group)((prev) => [...prev, { id: nextId(group), code: normalized, lote }]);
    setFeedback(
      `Nova cor ${normalized} adicionada em ${groupTitle(group)} com o lote ${lote}. Já disponível em todo o sistema.`
    );
    return true;
  };

  const deleteLote = (group: GroupKey) => (id: string) => {
    const row = rowsOf(group).find((r) => r.id === id);
    if (!row) return;

    setRows(group)((prev) => prev.filter((r) => r.id !== id));
    setFeedback(`${row.code} removido de ${groupTitle(group)} (protótipo).`);
  };

  const total = lm.length + gl.length;

  return (
    <div>
      <div className="overflow-hidden rounded-lg border-2 border-slate-900 bg-white shadow-[0_24px_50px_-30px_rgba(15,23,42,0.45)]">
        {/* Barra do aplicativo */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-navy px-3 py-2 text-white">
          <AcetechMiniLogo light />
          <span className="hidden font-mono text-[7px] uppercase tracking-[0.16em] text-slate-400 sm:inline">
            Casa de Tintas &amp; Operação de Impressão
          </span>
          <span
            className="whitespace-nowrap rounded border border-white/15 bg-white/10 px-1.5 py-1 text-[7.5px] text-slate-200"
            aria-hidden="true"
          >
            ← Voltar ao portal
          </span>
        </div>

        <div className="p-2.5 sm:p-3">
          {/* Título + pesquisa */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="font-display text-[14px] font-extrabold uppercase leading-tight tracking-tight text-slate-900 sm:text-[16px]">
                Lotes de Tintas – Painel Mestre
              </h3>
              <p className="mt-1 text-[8.5px] leading-snug text-slate-500">
                O que você altera, altera em todos os setores automaticamente.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="hidden items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1.5 text-[8px] text-slate-400 md:flex">
                <Search className="h-2.5 w-2.5" />
                Pesquisar por cor ou lote...
              </span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap rounded bg-navy px-2 py-1.5 text-[8px] font-bold uppercase leading-none tracking-wide text-white">
                <Printer className="h-2.5 w-2.5" />
                Imprimir lotes
              </span>
            </div>
          </div>

          {/* Status */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-slate-200 pb-1.5 text-[8px] leading-snug text-slate-500">
            <span>
              <span className="font-mono text-[9px] font-semibold text-slate-700">{total}</span>{" "}
              cores cadastradas{" "}
              <span className="text-slate-400">
                · {lm.length} LM + {gl.length} GL
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse"
                aria-hidden="true"
              />
              Sincronização em tempo real com Firestore
            </span>
          </div>

          {feedback ? (
            <p
              role="status"
              aria-live="polite"
              className="mt-2 rounded-[3px] border border-emerald-300 bg-emerald-50 px-2 py-1.5 text-[8.5px] font-medium leading-snug text-emerald-800"
            >
              {feedback}
            </p>
          ) : null}

          {/* Painéis COR LM e COR GL */}
          <div className="mt-2.5 grid items-start gap-2 lg:grid-cols-2">
            <LoteCard
              title="Cor LM"
              rows={lm}
              onChange={changeLote("lm")}
              onSave={saveLote("lm")}
              onDelete={deleteLote("lm")}
              onAdd={addLote("lm")}
            />
            <LoteCard
              title="Cor GL"
              rows={gl}
              onChange={changeLote("gl")}
              onSave={saveLote("gl")}
              onDelete={deleteLote("gl")}
              onAdd={addLote("gl")}
            />
          </div>
        </div>
      </div>

      <p className="mt-2 text-[11px] leading-snug text-slate-400">
        Protótipo interativo: altere um lote e clique em SALVAR, adicione ou exclua cores.
      </p>
    </div>
  );
}
