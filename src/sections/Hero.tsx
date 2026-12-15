import { site } from "../data/site";
import { Arrow } from "../components/Icons";

export default function Hero() {
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h">Automatizador de Testes e apps mobile em React Native</h1>
            <p className="hero__lead">
              Sou Gabriel Hanel, no 6º semestre de Ciência da Computação. Automatizo testes de Web e API com Java,
              Selenium e Cypress e construo apps com React Native e Expo.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={site.email}>
                Enviar e-mail
                <Arrow />
              </a>
              <a className="btn btn--secondary" href="#projetos">Ver os projetos</a>
            </div>
          </div>
          <div className="hero__media span-6 start-7">
            <div className="phones">
              <img
                src="/img/phone-rodo.webp"
                srcSet="/img/phone-rodo-236.webp 236w, /img/phone-rodo.webp 472w"
                sizes="(max-width: 639px) 136px, 236px"
                alt="Tela do Rodômetro com os campos de quilometragem e de litros"
                width="472"
                height="996"
                fetchPriority="high"
              />
              <img
                src="/img/phone-gi.webp"
                srcSet="/img/phone-gi-236.webp 236w, /img/phone-gi.webp 472w"
                sizes="(max-width: 639px) 136px, 236px"
                alt="Tela de abertura do Global Imports com o logo da loja"
                width="472"
                height="996"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
