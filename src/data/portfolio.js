const lattesUrl = "https://lattes.cnpq.br/3505565550800728";

export const portfolio = {
  name: "Simone de Almeida",

  professionalTitle: "Terapeuta Ocupacional",

  email: "simone-almeida.sa@hubrasil.gov.br",

  lattesUrl,

  intro: [
    "Simone de Almeida é terapeuta ocupacional e egressa da Universidade Federal de Sergipe. Sua trajetória profissional reúne formação na área e experiências em serviços de assistência e reabilitação.",

    "Seu trabalho como terapeuta ocupacional está relacionado ao cuidado e à promoção da autonomia de seus pacientes, buscando apoiar pessoas com diferentes necessidades na realização de atividades cotidianas.",

    "Sua pesquisa de mestrado aprofunda o diálogo entre saúde, acessibilidade e inclusão, com destaque para pessoas com deficiência visual.",
  ],

  interests: [
    "Terapia Ocupacional",
    "Reabilitação",
    "Autonomia cotidiana",
    "Acessibilidade",
    "Inclusão",
  ],

  profileImage: `${import.meta.env.BASE_URL}images/simone-de-almeida.webp`,

  social: [
    {
      id: "instagram",
      name: "Instagram",
      accessibleName:
        "Acessar o perfil de Instagram de Simone de Almeida",
      displayValue: "@simonealmeida_to",
      url: "https://www.instagram.com/simonealmeida_to/",
      icon: "instagram",
    },
    {
      id: "lattes",
      name: "Currículo Lattes",
      accessibleName:
        "Consultar Currículo Lattes de Simone de Almeida",
      displayValue: "ID Lattes: 3505565550800728",
      url: lattesUrl,
      icon: "lattes",
    },
  ],
};