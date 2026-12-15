import { ArrowRight, Lock } from "lucide-react";
import { AcetechMiniLogo } from "../ui";

interface PortalItem {
  n: string;
  name: string;
  desc: string;
  target: string;
  restricted?: boolean;
}

interface PortalGroup {
  title: string;
  count: string;
  items: PortalItem[];
}

const GROUPS: PortalGroup[] = [
  {
    title: "Casa de Tintas",
    count: "04 módulos",
    items: [
      {
        n: "01",
        name: "RAT",
        desc: "Registro de Acompanhamento Técnico",
        target: "rat",
      },
      {
        n: "02",
        name: "CONTROLE DE PROCESSO E INSPEÇÃO",
        desc: "Controle de acompanhamento casa de tinta e operacional",
        target: "controle",
      },
      {
        n: "03",
        name: "RELATÓRIO PERFORMANCE CASA DE TINTAS",
        desc: "Indicadores e Performance",
        target: "performance",
        restricted: true,
      },
      {
        n: "04",
        name: "LOTES DE TINTAS",
        desc: "Consulta e Controle de Lotes",
        target: "lotes",
      },
    ],
  },
  {
    title: "Controle de Estoque",
    count: "02 módulos",
    items: [
      {
        n: "01",
        name: "ESTOQUE DE TINTAS",
        desc: "Última contagem e saldo disponível",
        target: "estoque",
        restricted: true,
      },
      {
        n: "02",
        name: "PEDIDO DE MERCADORIA",
        desc: "Pedido de tintas e reposição de estoque",
        target: "estoque",
        restricted: true,
      },
    ],
  },
];

/**
 * Recriação da tela inicial do sistema (Portal).
 * Os módulos funcionam como links reais: ao clicar, a apresentação salta
 * para o slide que demonstra aquele módulo.
 */
export function PortalMockup() {
  return (
    <div>
      <div className="overflow-hidden rounded-lg border-2 border-slate-900 bg-white shadow-[0_24px_50px_-30px_rgba(15,23,42,0.45)]">
        {/* Barra superior do sistema */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5 sm:px-6">
          <AcetechMiniLogo />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
            Portal
          </span>
        </div>

        <div className="px-5 py-5 sm:px-9 sm:py-6 lg:px-11 lg:py-7">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#0B7FB8] sm:text-[10px]">
            Casa de Tintas e Operação de Impressão
          </p>
          <h3 className="mt-2 font-display text-[23px] font-medium leading-[1.1] tracking-tight text-slate-800 sm:text-[27px] lg:text-[30px]">
            Selecione onde
            <br />
            você deseja acessar
          </h3>

          {GROUPS.map((group) => (
            <div key={group.title} className="mt-5 sm:mt-7">
              <div className="flex items-end justify-between gap-3 border-b border-slate-200 pb-2">
                <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-slate-800 sm:text-[12px]">
                  {group.title}
                </h4>
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  {group.count}
                </span>
              </div>

              <ul>
                {group.items.map((item) => (
                  <li
                    key={`${item.n}-${item.name}`}
                    className="border-b border-slate-100 last:border-b-0"
                  >
                    <a
                      href={`#${item.target}`}
                      className="group -mx-2 flex items-center gap-3 rounded-md px-2 py-2.5 transition-colors hover:bg-slate-50 focus-visible:bg-slate-50 sm:gap-4 sm:py-3"
                      aria-label={`${item.name} — abrir o slide deste módulo`}
                    >
                      <span className="w-5 shrink-0 font-mono text-[10px] text-slate-400 sm:w-6 sm:text-[11px]">
                        {item.n}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="font-display text-[10.5px] font-bold uppercase leading-tight tracking-[0.04em] text-slate-800 sm:text-[11.5px]">
                            {item.name}
                          </span>
                          {item.restricted ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-slate-500">
                              <Lock className="h-2.5 w-2.5" />
                              Restrito
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-0.5 block text-[10px] leading-snug text-slate-500 sm:truncate sm:text-[11px]">
                          {item.desc}
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-slate-800" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-2 text-[11px] leading-snug text-slate-400">
        Protótipo interativo: clique em um módulo para abrir o slide correspondente.
      </p>
    </div>
  );
}
