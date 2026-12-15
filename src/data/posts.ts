/*
  Artigos do blog. A lista começa vazia e o blog fica desligado (comentado em App.tsx,
  Home.tsx, Nav.tsx e Footer.tsx) até o primeiro artigo.

  Para publicar um artigo:
  1. Acrescente um item em posts, do mais novo para o mais antigo (modelo abaixo).
  2. Coloque a capa em public/img/blog (1200 x 675, .webp).
  3. No primeiro artigo, tire os comentários marcados com "BLOG" nos quatro arquivos acima.
     O artigo abre em /blog/<slug>.
*/

export type PostSection = { heading?: string; paragraphs: string[] };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // "15 de dezembro de 2026"
  readingTime: string; // "5 min"
  cover?: { src: string; alt: string };
  body: PostSection[];
  repo?: string;
};

export const posts: Post[] = [
  // MODELO de artigo:
  // {
  //   slug: "nome-do-artigo",
  //   title: "TÍTULO DO ARTIGO",
  //   summary: "RESUMO EM UMA LINHA.",
  //   date: "DIA de MÊS de ANO",
  //   readingTime: "5 min",
  //   cover: { src: "/img/blog/nome-do-artigo.webp", alt: "DESCRIÇÃO DA CAPA" },
  //   body: [
  //     { paragraphs: ["PRIMEIRO PARÁGRAFO: o contexto e a pergunta que o artigo responde."] },
  //     { heading: "SUBTÍTULO", paragraphs: ["PARÁGRAFO.", "OUTRO PARÁGRAFO."] },
  //   ],
  //   repo: "https://github.com/Gabrielhanel/REPOSITÓRIO",
  // },
];
