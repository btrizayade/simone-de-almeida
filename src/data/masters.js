export const mastersResearch = {
  researcher: "Simone de Almeida",

  institution: "Universidade Federal de Sergipe (UFS)",

  program:
    "Programa de Pós-Graduação Profissional em Gestão e Inovação Tecnológica em Saúde (PPGITS)",

  degree: "Mestrado em Ciências da Saúde",

  status: "Pesquisa em andamento",

  academicTitle:
    "Design para inclusão de profissionais com deficiência visual nos hospitais universitários de Sergipe",

  technologyTitle:
    "Protocolo de Gestão de Requisitos de Acessibilidade Digital para Sistemas Hospitalares",

  advisor: "Prof. Dr. Jean Clemisson Santos Rosa",

  coAdvisor: "Profa. Dra. Lidiany Cerqueira Santos",

  lattesUrl: "https://lattes.cnpq.br/3505565550800728",

  problem: {
    title: "O problema investigado",

    description:
      "Os sistemas web utilizados na gestão e na assistência hospitalar, como os prontuários eletrônicos do AGHUX, apresentam interfaces predominantemente visuais e incompatibilidades com tecnologias assistivas.",

    details: [
      "Dificuldades de utilização por meio de leitores de tela, navegação por teclado e recursos de alto contraste.",

      "Redução da autonomia de profissionais de saúde e trabalhadores administrativos cegos ou com baixa visão.",

      "Dependência de terceiros para realizar atividades como o registro de evoluções clínicas.",

      "Riscos relacionados à segurança da informação, à privacidade de dados sensíveis e à autonomia profissional.",
    ],
  },

  solution: {
    description:
      "Proposta de desenvolvimento de um Protocolo de Gestão de Requisitos de Acessibilidade Digital, concebido como artefato gerencial e normativo para orientar equipes de Tecnologia da Informação e Comunicação (TIC) e desenvolvedores de sistemas de saúde.",

    purpose:
      "Estabelecer critérios técnicos para diagnosticar, classificar, priorizar e orientar a correção de barreiras de acessibilidade em sistemas hospitalares.",

    differentiators: [
      {
        id: "diagnostico-estruturado",
        title: "Diagnóstico estruturado",
        description:
          "Organização de critérios técnicos para identificar e classificar barreiras de acessibilidade.",
      },
      {
        id: "priorizacao-de-requisitos",
        title: "Priorização de requisitos",
        description:
          "Orientação para priorizar problemas conforme sua relevância para a utilização dos sistemas.",
      },
      {
        id: "experiencia-dos-profissionais",
        title: "Experiência dos profissionais",
        description:
          "Integração da experiência cotidiana de profissionais cegos e com baixa visão na avaliação dos requisitos funcionais.",
      },
      {
        id: "avaliacao-tecnica-e-pratica",
        title: "Avaliação técnica e prática",
        description:
          "Combinação de auditorias automatizadas, inspeções e validação em contextos de trabalho assistencial e administrativo.",
      },
    ],

    standardsNote:
      "A proposta considera diretrizes de acessibilidade como WCAG e MAG, para unir automatização e experiência real dos profissionais.",
  },

  methodology: {
    name: "Design Science Research (DSR)",

    description:
      "A abordagem Design Science Research (DSR) orienta o desenvolvimento e a avaliação do artefato tecnológico proposto.",
  },

  completedSteps: [
    {
      id: "busca-de-anterioridade-e-revisao-da-literatura",
      title: "Busca de anterioridade e revisão sistemática da literatura",

      description:
        "Mapeamento em bases científicas e patentárias, incluindo INPI, Espacenet, PubMed, IEEE, Scopus e SOL, para investigar soluções e protocolos relacionados ao contexto hospitalar do SUS.",
    },
    {
      id: "mapeamento-demografico-institucional",
      title: "Mapeamento demográfico institucional",

      description:
        "Análise censitária da Rede HU Brasil para identificar vínculos de trabalhadores com deficiência e registros de profissionais com deficiência visual.",
    },
    {
      id: "protocolo-de-pesquisa-e-governanca-etica",
      title: "Protocolo de pesquisa e governança ética",

      description:
        "Delineamento metodológico estruturado por Design Science Research (DSR), informado como concluído e submetido ao Comitê de Ética em Pesquisa da UFS (CEP/UFS).",
    },
  ],

  institutionalData: [
    {
      id: "vinculos-trabalhadores-com-deficiencia",
      value: "3.849",
      label:
        "Vínculos de trabalhadores com deficiência identificados no mapeamento institucional.",
    },
    {
      id: "proporcao-do-quadro",
      value: "6,01%",
      label:
        "Proporção do quadro indicada na apresentação para os vínculos identificados.",
    },
    {
      id: "registros-trabalhadores-com-deficiencia-visual",
      value: "1.089",
      label:
        "Registros de trabalhadores com deficiência visual na Rede HU Brasil.",
    },
    {
      id: "percentual-deficiencia-visual",
      value: "27,8%",
      label:
        "Percentual de deficiência visual informado no mapeamento apresentado.",
    },
  ],

  nextSteps: [
    {
      id: "coleta-empirica",
      title: "Coleta empírica",
      description:
        "Auditoria técnica, autoetnografia e diários reflexivos.",
    },
    {
      id: "prototipagem",
      title: "Prototipagem",
      description:
        "Desenvolvimento do protocolo de gestão de requisitos de acessibilidade.",
    },
    {
      id: "simulacao-de-uso",
      title: "Simulação de uso",
      description:
        "Experimentação do protocolo em cenários de utilização.",
    },
    {
      id: "validacao-por-especialistas",
      title: "Validação por especialistas",
      description:
        "Avaliação por um comitê de oito especialistas, com meta de Índice de Validade de Conteúdo igual ou superior a 0,80.",
    },
  ],

  applications: [
    {
      id: "seguranca-juridica-e-mitigacao-de-riscos",
      title: "Segurança jurídica e mitigação de riscos",

      description:
        "Consideração de marcos normativos e diretrizes relacionados à acessibilidade, incluindo a Lei Brasileira de Inclusão (LBI), a Lei Geral de Proteção de Dados (LGPD) e a Estratégia de Saúde Digital.",

      references: [
        {
          id: "lei-brasileira-de-inclusao",
          label:
            "Lei Brasileira de Inclusão — Lei nº 13.146/2015",

          url:
            "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm",
        },
        {
          id: "lei-geral-de-protecao-de-dados",
          label:
            "Lei Geral de Proteção de Dados — Lei nº 13.709/2018",

          url:
            "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
        },
      ],
    },
    {
      id: "eficiencia-operacional-e-qualidade-assistencial",
      title: "Eficiência operacional e qualidade assistencial",

      description:
        "Promoção de maior autonomia e equidade nas condições de trabalho para profissionais de saúde com deficiência visual no atendimento ao SUS.",
    },
    {
      id: "escalabilidade",
      title: "Escalabilidade",

      description:
        "Possibilidade de aplicação em hospitais da Rede HU Brasil, hospitais públicos, clínicas privadas, healthtechs e empresas desenvolvedoras de prontuários eletrônicos e sistemas corporativos web.",
    },
  ],

  partnerships: [
    {
      id: "governanca-de-tic-e-nucleos-de-inovacao",
      title:
        "Governança de TIC hospitalar e Núcleos de Inovação Tecnológica",

      description:
        "Busca por ambientes de homologação, como instalações de teste do AGHUX, para auditorias e simulações sem exposição de dados reais de pacientes.",
    },
    {
      id: "empresas-de-software-em-saude",
      title: "Empresas de software em saúde",

      description:
        "Possibilidade de desenvolvimento conjunto, testes de mercado e incorporação dos requisitos do protocolo aos ciclos de engenharia e atualização de prontuários eletrônicos.",
    },
    {
      id: "especialistas-em-acessibilidade-e-informatica-em-saude",
      title:
        "Especialistas em acessibilidade digital e informática em saúde",

      description:
        "Participação prevista no comitê de validação técnica do artefato e na capacitação de equipes de desenvolvimento.",
    },
  ],

  sourceNote:
    "Conteúdo organizado a partir do Currículo Lattes e do material de apresentação da pesquisa fornecido para este portfólio.",
};