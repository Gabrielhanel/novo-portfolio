/*
  Projetos do portfólio. Para adicionar um projeto, acrescente um item na lista certa;
  as seções da página inicial se montam a partir destas listas.

  - mobileApps: a seção fixa em que a tela do app troca ao rolar (pinned-chapters).
    Funciona com 2 a 4 apps. Passando de 4, mova os mais antigos para uma grade como a de aiProjects.
  - aiProjects: uma grade que cresce, dois por linha. Com 3 ou 4 projetos a seção passa
    sozinha para duas telas de altura.
  - designs: os protótipos do Figma.

  As imagens ficam em public/img. Use .webp e, quando houver, uma versão menor para o celular.
*/

export type MobileApp = {
  title: string;
  description: string;
  image: { src: string; small: string; alt: string };
  github: string;
  figma?: string;
};

export const mobileApps: MobileApp[] = [
  {
    title: "Global Imports: catálogo e compra de carros",
    description:
      "Busca, filtros, favoritos, carrinho e checkout sobre uma API externa via Axios, com envio de imagens ao Cloudinary.",
    image: {
      src: "/img/app-gi.webp",
      small: "/img/app-gi-600.webp",
      alt: "Tela de abertura do Global Imports com o logo da loja",
    },
    github: "https://github.com/Gabrielhanel/globalImports",
    figma: "https://www.figma.com/design/i7PeVQSJmY0PN12IEUVdLo/Prot%C3%B3tipo-de-Alta-Fidelidade?node-id=0-1",
  },
  {
    title: "Rodômetro: consumo de combustível",
    description:
      "Recebe a quilometragem e os litros, calcula a média em km/L e classifica o consumo de A, acima de 12, a E.",
    image: {
      src: "/img/app-rodo.webp",
      small: "/img/app-rodo-600.webp",
      alt: "Tela do Rodômetro com os campos de quilometragem e de litros e o botão de calcular",
    },
    github: "https://github.com/Gabrielhanel/rodometro-ts",
    figma: "https://www.figma.com/design/3J8loBnPh568e6xnVIn8zI/Rodometro?node-id=0-1",
  },
  {
    title: "Holocron Archives: guia de Star Wars",
    description:
      "Personagens, naves e filmes lidos da SWAPI com Axios; cada personagem abre uma tela de detalhes.",
    image: {
      src: "/img/app-holo.webp",
      small: "/img/app-holo-600.webp",
      alt: "Lista de personagens no Holocron Archives: Luke Skywalker, Darth Vader, Han Solo, Yoda e Chewbacca",
    },
    github: "https://github.com/Gabrielhanel/holocron-archives",
    figma: "https://www.figma.com/design/O1voqMFFVdNqsK3pyMwFyq/Holocron-Archives?node-id=0-1",
  },
];

export type AiProject = {
  title: string;
  language: string;
  description: string;
  image: {
    src: string;
    width: number;
    height: number;
    small: string;
    smallWidth: number;
    alt: string;
  };
  href: string;
  linkLabel: string;
};

export const aiProjects: AiProject[] = [
  {
    title: "Jarvis: assistente de voz para Windows",
    language: "Python",
    description:
      "Ouve e fala no próprio computador com Whisper e Kokoro, conversa com a IA da Anthropic e mostra um robô 3D que reage.",
    image: {
      src: "/img/jarvis-1100.webp",
      width: 1100,
      height: 619,
      small: "/img/jarvis-600.webp",
      smallWidth: 600,
      alt: "Modo imersivo do Jarvis: o robô 3D em tela cheia, com os botões de microfone embaixo",
    },
    href: "https://github.com/Gabrielhanel/jarvis",
    linkLabel: "Código e instalador no GitHub",
  },
  {
    title: "JobInsight: o que as vagas pedem",
    language: "Python",
    description:
      "Busca vagas por cargo e mostra em quantas delas cada tecnologia, diferencial e soft skill aparece, por senioridade.",
    image: {
      src: "/img/jobinsight-1280.webp",
      width: 1280,
      height: 720,
      small: "/img/jobinsight-640.webp",
      smallWidth: 640,
      alt: "JobInsight com a análise de 9 vagas de Desenvolvedor Python e o percentual de cada tecnologia pedida",
    },
    href: "https://github.com/Gabrielhanel/job-insight-chat",
    linkLabel: "Código no GitHub",
  },
  {
    title: "Scriptorium: plataforma de estudo Full Stack",
    language: "JavaScript",
    description:
      "82 cursos com aulas, exercícios corrigidos sem IA, laboratório de código no navegador e revisão espaçada, tudo rodando local.",
    image: {
      src: "/img/scriptorium-1280.webp",
      width: 1280,
      height: 720,
      small: "/img/scriptorium-640.webp",
      smallWidth: 640,
      alt: "Tela inicial do Scriptorium com o progresso de estudo e os próximos conteúdos recomendados",
    },
    href: "https://github.com/Gabrielhanel/scriptorium",
    linkLabel: "Código no GitHub",
  },
];

export type Design = { title: string; image: string; alt: string; figma: string };

export const designs: Design[] = [
  {
    title: "Site da Foco Cartuchos",
    image: "/img/tela-sitefoco.png",
    alt: "Tela inicial do redesign da Foco Cartuchos, com uma impressora e o título A vida é da cor que você imprime",
    figma: "https://www.figma.com/design/yGmb0F2tbhr9XXXOWPO1xH/Site-foco?node-id=0-1",
  },
  {
    title: "App Pão do Fred",
    image: "/img/tela-appfred.png",
    alt: "Tela do app Pão do Fred",
    figma: "https://www.figma.com/design/DuaGNSOMfqVHkvaWFQ9ap0/app-fred?node-id=0-1",
  },
];
