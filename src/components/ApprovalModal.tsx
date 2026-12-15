import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ClipboardCheck, X } from "lucide-react";
import type { ApprovalRecord } from "../data/deck";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const INPUT =
  "w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#009FE3] focus:bg-white focus:outline-none";

/** Registro simples da aprovação do modelo durante a reunião (salvo nesta sessão). */
export function ApprovalModal({
  open,
  onClose,
  onApprove,
}: {
  open: boolean;
  onClose: () => void;
  onApprove: (record: ApprovalRecord) => void;
}) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [note, setNote] = useState("");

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;

    const date = new Date().toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    onApprove({
      name: name.trim(),
      role: role.trim(),
      note: note.trim(),
      date,
    });

    setName("");
    setRole("");
    setNote("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="approval"
          role="dialog"
          aria-modal="true"
          aria-labelledby="approval-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Fechar janela de aprovação"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-navy/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="deck-scroll relative z-10 max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
          >
            <div className="flex h-1.5 w-full" aria-hidden="true">
              <span className="h-full flex-1 bg-[#009FE3]" />
              <span className="h-full flex-1 bg-[#E6007E]" />
              <span className="h-full flex-1 bg-[#FFD100]" />
              <span className="h-full flex-1 bg-navy" />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-[#0B7FB8]">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2
                      id="approval-title"
                      className="font-display text-[19px] font-extrabold leading-tight tracking-tight text-slate-900"
                    >
                      Registrar aprovação do modelo
                    </h2>
                    <p className="mt-1 text-xs leading-snug text-slate-500">
                      Acetech Embalagens · validação do protótipo para iniciar os toques finais e
                      o back-end no Firebase.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar janela de aprovação"
                  className="-mr-1 -mt-1 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="approval-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Nome de quem aprova <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="approval-name"
                    name="name"
                    type="text"
                    required
                    autoFocus
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Ex: Diretor Industrial"
                    className={INPUT}
                  />
                </div>

                <div>
                  <label
                    htmlFor="approval-role"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Cargo / área{" "}
                    <span className="font-normal text-slate-400">(opcional)</span>
                  </label>
                  <input
                    id="approval-role"
                    name="role"
                    type="text"
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                    placeholder="Ex: PCP, Produção, Qualidade"
                    className={INPUT}
                  />
                </div>

                <div>
                  <label
                    htmlFor="approval-note"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Observações para os toques finais{" "}
                    <span className="font-normal text-slate-400">(opcional)</span>
                  </label>
                  <textarea
                    id="approval-note"
                    name="note"
                    rows={3}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Ex: Aprovado. Incluir campo de fornecedor no pedido de tintas."
                    className={`${INPUT} resize-y`}
                  />
                </div>

                <p className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-[11px] leading-snug text-amber-900">
                  O registro fica salvo nesta sessão de apresentação e aparece no slide de
                  encerramento.
                </p>

                <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:items-center sm:justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-slate-900/15 transition-colors hover:bg-navy-soft"
                  >
                    <CheckCircle2 className="h-4 w-4 text-coral" aria-hidden="true" />
                    Confirmar aprovação do modelo
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
