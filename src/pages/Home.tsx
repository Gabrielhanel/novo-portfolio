import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useKit, usePageMeta } from "../components/useKit";
import Hero from "../sections/Hero";
import Experience from "../sections/Experience";
import MobileApps from "../sections/MobileApps";
import AiProjects from "../sections/AiProjects";
import Naco from "../sections/Naco";
import Designs from "../sections/Designs";
import Education from "../sections/Education";
// BLOG: tire o comentário desta linha e da <BlogSection /> abaixo quando publicar o primeiro artigo.
// import BlogSection from "../sections/BlogSection";

export default function Home() {
  usePageMeta(
    // Título até ~60 caracteres e descrição até ~140: o Google corta os dois no celular. Mantenha igual em public/index.html.
    "Gabriel Hanel: Automatizador de Testes e apps React Native",
    "Automatizo testes de Web e API com Java, Selenium e Cypress e construo apps com React Native e Expo. Estudante de Ciência da Computação."
  );
  useKit(["/assets/layout/layout.js"]);

  return (
    <>
      <Nav home skipTo="top" />
      <main id="top">
        <Hero />
        <Experience />
        <MobileApps />
        <AiProjects />
        <Naco />
        <Designs />
        <Education />
        {/* <BlogSection /> */}
      </main>
      <Footer home />
    </>
  );
}
