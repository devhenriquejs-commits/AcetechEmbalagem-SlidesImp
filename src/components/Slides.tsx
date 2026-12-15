import { memo } from "react";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUp, CheckCircle2, Database, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PORTAL_POINTS, type ApprovalRecord } from "../data/deck";
import { AcetechMiniLogo, Callout, InfoBlock, Reveal, RightHeading, SlideShell } from "./ui";
import { PortalMockup } from "./mockups/PortalMockup";
import { ControleMockup } from "./mockups/ControleMockup";
import { RatMockup } from "./mockups/RatMockup";
import { PerformanceMockup } from "./mockups/PerformanceMockup";
import { LotesMockup } from "./mockups/LotesMockup";
import { EstoqueMockup } from "./mockups/EstoqueMockup";

/* ================================================================== */
/*  SLIDE 01 — PORTAL                                                  */
/* ================================================================== */

export const PortalSlide = memo(function PortalSlide() {
  return (
    <SlideShell
      id="portal"
      title="Onde tudo começa: o Portal"
      subtitle="Um só lugar para entrar em todos os módulos."
      visual={<PortalMockup />}
    >
      <Reveal>
        <RightHeading>O que cada um faz:</RightHeading>

        <ul className="mt-4 space-y-4 sm:mt-5 sm:space-y-5">
          {PORTAL_POINTS.map((point) => (
            <li key={point.label} className="flex gap-3">
              <span
                className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[#DC2B45]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-display text-[13.5px] font-bold uppercase leading-none tracking-[0.04em] text-slate-900 sm:text-[14px]">
                  {point.label}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-snug text-slate-600 sm:text-[14.5px]">
                  {point.text}
                  {point.tag ? (
                    <span className="ml-2 inline-block rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 align-middle font-mono text-[10.5px] font-semibold leading-none text-slate-800">
                      {point.tag}
                    </span>
                  ) : null}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.05}>
        <Callout tone="yellow" lines={["Antes era tudo no papel. Agora é tudo por aqui."]} />
      </Reveal>
    </SlideShell>
  );
});

/* ================================================================== */
/*  SLIDE 02 — CONTROLE DE PROCESSO                                    */
/* ================================================================== */

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-display text-[12.5px] font-bold uppercase leading-snug tracking-[0.04em] text-slate-900 sm:text-[13.5px]">
        {title}
      </p>
      <div className="mt-1 text-[13.5px] leading-[1.6] text-slate-600 sm:text-[14.5px]">
        {children}
      </div>
    </div>
  );
}

export const ControleSlide = memo(function ControleSlide() {
  return (
    <SlideShell
      id="controle"
      title="Controle de Processo: Ficha Colorista + Operador"
      visual={<ControleMockup />}
    >
      <Reveal>
        <RightHeading>O que é cada parte:</RightHeading>
        <div className="mt-4 space-y-4 sm:mt-5 sm:space-y-5">
          <Part title="1 - Ficha Colorista">
            <p>Cliente, OP, arte, cores, Delta, viscosidade.</p>
            <p className="mt-1.5 font-semibold text-slate-800">Quem preenche: colorista.</p>
          </Part>

          <Part title="2 - Ficha Operador">
            <p>Lado tratamento, largura, espessura, encaixe, selagem, ANILOX.</p>
            <p className="mt-1.5 font-semibold text-slate-800">Quem preenche: operador.</p>
          </Part>

          <Part title="3 - Painel Colorista">
            <p>
              E só clicar na tinta que ela vai{" "}
              <strong className="font-semibold text-slate-800">AUTOMATICAMENTE</strong> p/ a
              ficha. Sem digitar, sem erro.
            </p>
          </Part>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <Callout
          tone="green"
          label="Painel 3 - automático"
          lines={["Clicou na tinta → já aparece na ficha com lote e tudo."]}
        />
      </Reveal>
    </SlideShell>
  );
});

/* ================================================================== */
/*  SLIDE 03 — RAT                                                     */
/* ================================================================== */

export const RatSlide = memo(function RatSlide() {
  return (
    <SlideShell
      id="rat"
      title="RAT — Registro Oficial da Produção"
      visual={<RatMockup />}
    >
      <Reveal>
        <RightHeading>O que é o RAT:</RightHeading>
        <div className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4">
          <InfoBlock label="Fluxo">
            Após a conclusão e o salvamento da ficha no Controle de Processo, os dados são
            transferidos automaticamente para o Relatório de Acompanhamento Técnico / Operacional
            — RAT (FR-094).
          </InfoBlock>

          <InfoBlock label="Preenchimento">
            O preenchimento é realizado de forma automática, a partir das informações lançadas
            nas fichas do colorista e do operador.
          </InfoBlock>

          <InfoBlock label="Conferência">
            É imprescindível conferir a integridade e a exatidão dos dados transferidos. Caso
            seja identificada qualquer divergência ou campo pendente, o preenchimento
            complementar deve ser efetuado manualmente antes da finalização.
          </InfoBlock>

          <InfoBlock label="Finalização">
            Após a conferência, salvar o RAT para atualizar a ficha e gerar o documento em PDF
            para arquivamento e rastreabilidade.
          </InfoBlock>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <Callout
          tone="yellow"
          lines={["A ficha não some. Ela vai para o RAT, já preenchida. Só conferir e salvar."]}
        />
      </Reveal>
    </SlideShell>
  );
});

/* ================================================================== */
/*  SLIDE 04 — PERFORMANCE                                             */
/* ================================================================== */

export const PerformanceSlide = memo(function PerformanceSlide() {
  return (
    <SlideShell
      id="performance"
      title="Painel de Performance da Equipe"
      visual={<PerformanceMockup />}
    >
      <Reveal>
        <RightHeading>Para que serve:</RightHeading>
        <div className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4">
          <InfoBlock label="Acompanhamento">
            Painel desenvolvido para que líderes e coloristas acompanhem o desempenho da equipe,
            com conferência semanal e mensal do trabalho realizado.
          </InfoBlock>

          <InfoBlock label="Delta casa × máquina">
            Permite conferir com qual Delta a tinta foi preparada na casa de tintas e com qual
            Delta ela chegou na máquina.
          </InfoBlock>

          <InfoBlock label="Divergência">
            Caso seja identificada uma diferença significativa entre os valores, a causa deve ser
            investigada e corrigida, pois essa variação impacta diretamente no acerto de tinta e
            atrasa a produção.
          </InfoBlock>

          <InfoBlock label="Tempo de acerto">
            Permite conferir o tempo gasto no acerto de tinta, possibilitando a avaliação da
            eficiência do processo e a identificação de oportunidades de melhoria.
          </InfoBlock>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <Callout
          tone="blue"
          lines={["Aqui a gente enxerga o trabalho da equipe. Delta, tempo e onde melhorar."]}
        />
      </Reveal>
    </SlideShell>
  );
});

/* ================================================================== */
/*  SLIDE 05 — LOTES DE TINTAS                                         */
/* ================================================================== */

export const LotesSlide = memo(function LotesSlide() {
  return (
    <SlideShell
      id="lotes"
      title="Lotes de Tintas — Painel Mestre"
      visual={<LotesMockup />}
    >
      <Reveal>
        <RightHeading>Para que serve:</RightHeading>
        <div className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4">
          <InfoBlock label="Função">
            Nesta tela é realizada a alteração dos números dos lotes das tintas utilizadas na
            produção.
          </InfoBlock>

          <InfoBlock label="Atualização automática">
            Após a alteração, o novo número do lote é atualizado automaticamente no Controle de
            Processo e em todos os setores, sem a necessidade de lançamento manual em cada ficha.
          </InfoBlock>

          <InfoBlock label="Acesso">
            Página disponível para qualquer colaborador realizar a modificação, garantindo
            agilidade na atualização das informações e continuidade do processo produtivo.
          </InfoBlock>

          <InfoBlock label="Padronização">
            A atualização centralizada evita divergências entre setores, mantém a rastreabilidade
            do lote utilizado e assegura a confiabilidade dos registros.
          </InfoBlock>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <Callout
          tone="green"
          lines={[
            "Alterou aqui, alterou em todo lugar.",
            "Qualquer colaborador pode atualizar.",
          ]}
        />
      </Reveal>
    </SlideShell>
  );
});

/* ================================================================== */
/*  SLIDE 06 — ESTOQUE + PEDIDO                                        */
/* ================================================================== */

export const EstoqueSlide = memo(function EstoqueSlide() {
  return (
    <SlideShell
      id="estoque"
      title="Controle de Estoque + Pedido de Tintas"
      visual={<EstoqueMockup />}
    >
      <Reveal>
        <RightHeading>Como funciona:</RightHeading>
        <div className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4">
          <InfoBlock label="1 - Controle de estoque">
            Nesta tela é possível visualizar a quantidade de tintas disponíveis em estoque, desde
            a última contagem realizada, garantindo visibilidade e controle.
          </InfoBlock>

          <InfoBlock label="2 - Pedido de tintas">
            Nesta tela é realizado o pedido de tintas, com a definição da tinta, quantidade e KG
            por balde, sendo o pedido salvo e integrado ao controle de estoque.
          </InfoBlock>

          <InfoBlock label="Acesso fácil">
            O pedido pode ser realizado tanto pelo celular quanto pelo computador, permitindo
            agilidade e autonomia para o colaborador, independentemente do local onde estiver.
          </InfoBlock>

          <InfoBlock label="Controle">
            A integração entre estoque e pedido evita falta de tinta, evita pedidos duplicados e
            mantém a rastreabilidade do que foi solicitado e utilizado.
          </InfoBlock>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <Callout
          tone="yellow"
          lines={[
            "Aqui eu vejo o que tem e já faço o pedido pelo celular ou computador.",
          ]}
        />
      </Reveal>
    </SlideShell>
  );
});

/* ================================================================== */
/*  SLIDE 07 — ENCERRAMENTO                                            */
/* ================================================================== */

const NEXT_STEPS = [
  {
    title: "Validar o modelo e os campos",
    text: "Aprovar a estrutura das telas e sugerir ajustes de campos para a rotina da Acetech.",
  },
  {
    title: "Toques finais no sistema",
    text: "Refinar layout, regras e permissões conforme o retorno da equipe.",
  },
  {
    title: "Back-end no Firebase",
    text: "Colocar o banco de dados em produção e liberar o uso na casa de tintas e nas impressoras.",
  },
];

function Chip({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-slate-200">
      <Icon className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
      {children}
    </span>
  );
}

function ClosingCard() {
  return (
    <div className="relative overflow-hidden rounded-lg border-2 border-slate-900 bg-navy p-6 text-white shadow-[0_24px_50px_-30px_rgba(15,23,42,0.6)] sm:p-8 lg:p-10">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#009FE3]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E6007E]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex h-full flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AcetechMiniLogo light />
          <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-400">
            Apresentação de Projeto
          </span>
        </div>

        <div className="mt-7 flex items-center gap-3 sm:mt-9">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 font-display text-sm font-bold text-white ring-1 ring-white/20">
            HL
          </span>
          <div className="min-w-0">
            <p className="font-display text-[15px] font-bold leading-tight sm:text-base">
              Henrique Pereira Lima
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-slate-400 sm:text-xs">
              Colorista · Idealizador do sistema · Acetech Embalagens
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-lg font-display text-[20px] font-bold leading-snug tracking-tight text-white sm:mt-8 sm:text-[24px] lg:text-[27px]">
          Um sistema feito de dentro da fábrica, por quem vive a rotina das{" "}
          <span className="text-[#38BDF8]">tintas</span> e da{" "}
          <span className="text-[#FFD100]">impressão</span>.
        </p>

        <p className="mt-3 max-w-lg text-[12.5px] leading-relaxed text-slate-300 sm:text-[13.5px]">
          Protótipo desenvolvido com auxílio de Inteligência Artificial, preparado para rodar com
          o banco de dados em tempo real do Firebase.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
          <Chip icon={Sparkles}>Desenvolvido com auxílio de IA</Chip>
          <Chip icon={Database}>Banco de dados Firebase</Chip>
          <Chip icon={CheckCircle2}>Modelo para aprovação</Chip>
        </div>

        <div className="mt-7 flex h-1.5 w-full gap-0 overflow-hidden rounded-full sm:mt-9" aria-hidden="true">
          <span className="h-full flex-1 bg-[#009FE3]" />
          <span className="h-full flex-1 bg-[#E6007E]" />
          <span className="h-full flex-1 bg-[#FFD100]" />
          <span className="h-full flex-1 bg-white" />
        </div>
      </div>
    </div>
  );
}

export const ClosingSlide = memo(function ClosingSlide({
  approval,
  onOpenApproval,
}: {
  approval: ApprovalRecord | null;
  onOpenApproval: () => void;
}) {
  return (
    <SlideShell
      id="encerramento"
      title="Obrigado."
      subtitle="Vamos tirar o sistema do papel?"
      visual={<ClosingCard />}
    >
      <Reveal>
        <RightHeading>Próximos passos</RightHeading>
        <ol className="mt-4 space-y-3.5">
          {NEXT_STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-3">
              <span className="font-mono text-[11px] font-bold leading-[1.55] text-[#DC2B45]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="font-display text-[13.5px] font-bold leading-snug text-slate-900">
                  {step.title}
                </p>
                <p className="mt-0.5 text-[13px] leading-[1.55] text-slate-600">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal delay={0.05}>
        <Callout
          tone="yellow"
          lines={[
            "Este sistema ainda é um modelo. Falta a aprovação de vocês para darmos os toques finais e trabalharmos no back-end.",
          ]}
        />
      </Reveal>

      <Reveal delay={0.08}>
        {approval ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-emerald-300 bg-emerald-50 px-5 py-4"
          >
            <p className="flex items-center gap-2 font-display text-[14px] font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Modelo aprovado nesta reunião
            </p>
            <p className="mt-1 text-[12.5px] leading-snug text-emerald-900">
              Registrado por <strong>{approval.name}</strong>
              {approval.role ? ` — ${approval.role}` : ""} em {approval.date}.
            </p>
            {approval.note ? (
              <p className="mt-1 text-[12.5px] italic leading-snug text-emerald-900/80">
                “{approval.note}”
              </p>
            ) : null}
          </div>
        ) : null}

        <button
          type="button"
          onClick={onOpenApproval}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-[13.5px] font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5 hover:bg-navy-soft sm:w-auto"
        >
          {approval ? "Registrar nova aprovação" : "Registrar aprovação do modelo"}
          <ArrowRight className="h-4 w-4 text-coral" aria-hidden="true" />
        </button>

        <p className="mt-3">
          <a
            href="#portal"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Voltar ao início da apresentação
          </a>
        </p>
      </Reveal>
    </SlideShell>
  );
});
