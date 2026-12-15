/*
  Certificados da página /certificados. Um certificado novo é um item a mais:
  coloque a imagem em public/img (a grande e uma de 700px de largura) e preencha image.
  Sem imagem, deixe image de fora: ele aparece numa lista abaixo da grade.
*/

export type Certificate = {
  title: string;
  issuer: string;
  facts: string;
  image?: { src: string; small: string; width: number; height: number; alt: string };
};

export const certificates: Certificate[] = [
  {
    title: "Desenvolvimento de Soluções Full Stack",
    issuer: "ATITUS",
    facts: "ATITUS · 400 h · 2024/2",
    image: {
      src: "/img/cert-fullstack.webp",
      small: "/img/cert-fullstack-700.webp",
      width: 1400,
      height: 985,
      alt: "Certificado da ATITUS: qualificação em Desenvolvimento de Soluções Full Stack, 400 horas",
    },
  },
  {
    title: "Desenvolvimento de Aplicações Júnior",
    issuer: "ATITUS",
    facts: "ATITUS · 400 h · 2024/1",
    image: {
      src: "/img/cert-aplicacoes.webp",
      small: "/img/cert-aplicacoes-700.webp",
      width: 1400,
      height: 986,
      alt: "Certificado da ATITUS: qualificação em Desenvolvimento de Aplicações Júnior, 400 horas",
    },
  },
  {
    title: "Engenharia de Software",
    issuer: "ATITUS",
    facts: "ATITUS · 400 h · 2025/1",
    image: {
      src: "/img/cert-engsoftware.webp",
      small: "/img/cert-engsoftware-700.webp",
      width: 1400,
      height: 991,
      alt: "Certificado da ATITUS: qualificação em Engenharia de Software, 400 horas",
    },
  },
  {
    title: "Arquitetura de Soluções em Cloud",
    issuer: "ATITUS",
    facts: "ATITUS · 400 h · 2025/2",
    image: {
      src: "/img/cert-cloud.webp",
      small: "/img/cert-cloud-700.webp",
      width: 1400,
      height: 991,
      alt: "Certificado da ATITUS: qualificação em Arquitetura de Soluções em Cloud, 400 horas",
    },
  },
  {
    title: "Hardware e Computação Distribuída",
    issuer: "Universidade ATITUS",
    facts: "Universidade ATITUS · 400 h · 2026/1",
    image: {
      src: "/img/cert-hardware.webp",
      small: "/img/cert-hardware-700.webp",
      width: 1095,
      height: 774,
      alt: "Certificado da Universidade ATITUS: qualificação em Hardware e Computação Distribuída, 400 horas",
    },
  },
  {
    title: "AWS Cloud Foundations",
    issuer: "AWS Academy",
    facts: "AWS Academy · 20 h · 2025",
    image: {
      src: "/img/cert-aws.webp",
      small: "/img/cert-aws-700.webp",
      width: 1400,
      height: 1103,
      alt: "Certificado da AWS Academy: Cloud Foundations, 20 horas, emitido em 2025",
    },
  },
  {
    title: "Postman: do zero ao avançado e testes automatizados",
    issuer: "Udemy",
    facts: "Udemy · 3 h · 2026",
    image: {
      src: "/img/cert-postman.webp",
      small: "/img/cert-postman-700.webp",
      width: 1400,
      height: 1041,
      alt: "Certificado da Udemy: Postman, do zero ao avançado com testes automatizados, 3 horas",
    },
  },
  {
    title: "HTML5 e CSS3, módulo 1",
    issuer: "Curso em Vídeo",
    facts: "Curso em Vídeo · 40 h · 2024",
    image: {
      src: "/img/cert-html.webp",
      small: "/img/cert-html-700.webp",
      width: 1157,
      height: 860,
      alt: "Certificado do Curso em Vídeo: HTML5 e CSS3, módulo 1 de 5, 40 horas",
    },
  },
  {
    title: "Testes automatizados com Selenium e Java",
    issuer: "Udemy",
    facts: "Concluído na Udemy em 2026.",
  },
];
