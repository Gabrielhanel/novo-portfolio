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
    "Gabriel Hanel: Automatizador de Testes e apps mobile em React Native",
    "Gabriel Hanel, Automatizador de Testes na Spread: testes de Web e API com Selenium e Cypress, apps em React Native (Global Imports, Rodômetro, Holocron Archives), projetos com IA (Jarvis, JobInsight), o NɅCO e telas no Figma (Foco Cartuchos, Pão do Fred)."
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
