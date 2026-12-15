export interface SlideMeta {
  id: string;
  num: string;
  /** Rótulo curto exibido na barra superior, ex.: "PORTAL" */
  label: string;
  /** Linha de contexto da barra superior */
  headerSub: string;
  /** Título usado no sumário da apresentação */
  navTitle: string;
}

export const DECK: SlideMeta[] = [
  {
    id: "portal",
    num: "01",
    label: "Portal",
    headerSub: "Automação · Casa de Tintas e Operação de Impressão",
    navTitle: "Onde tudo começa: o Portal",
  },
  {
    id: "controle",
    num: "02",
    label: "Controle",
    headerSub: "Controle de Processo e Inspeção",
    navTitle: "Controle de Processo: Ficha Colorista + Operador",
  },
  {
    id: "rat",
    num: "03",
    label: "RAT",
    headerSub: "Relatório de Acompanhamento Técnico / Operacional",
    navTitle: "RAT — Registro Oficial da Produção",
  },
  {
    id: "performance",
    num: "04",
    label: "Performance",
    headerSub: "Casa de Tintas e Operação de Impressão · Performance em Tempo Real",
    navTitle: "Painel de Performance da Equipe",
  },
  {
    id: "lotes",
    num: "05",
    label: "Lotes de Tintas",
    headerSub: "Casa de Tintas e Operação de Impressão · Painel Mestre",
    navTitle: "Lotes de Tintas — Painel Mestre",
  },
  {
    id: "estoque",
    num: "06",
    label: "Estoque",
    headerSub: "Casa de Tintas e Operação de Impressão · Controle de Estoque",
    navTitle: "Controle de Estoque + Pedido de Tintas",
  },
  {
    id: "encerramento",
    num: "07",
    label: "Encerramento",
    headerSub: "Apresentação de Projeto · Acetech Embalagens",
    navTitle: "Obrigado — Próximos passos do projeto",
  },
];

export interface PortalPoint {
  label: string;
  text: string;
  tag?: string;
}

export const PORTAL_POINTS: PortalPoint[] = [
  { label: "RAT", text: "Registro de Acompanhamento Técnico da produção." },
  { label: "CONTROLE DE PROCESSO", text: "Onde começa tudo. Operador + Colorista." },
  { label: "PERFORMANCE", text: "Tempo certo + Delta certo.", tag: "Média 3.0" },
  { label: "LOTES DE TINTAS", text: "Chegou tinta nova, atualiza aqui." },
  { label: "ESTOQUE DE TINTAS", text: "Sempre a ÚLTIMA CONTAGEM." },
  { label: "PEDIDO DE ESTOQUE", text: "Para FAZER O PEDIDO p/ repor o estoque." },
];

export interface ApprovalRecord {
  name: string;
  role: string;
  note: string;
  date: string;
}
