import { site } from "../data/site";
import { Chevron, LogoMark, MenuIcon } from "./Icons";

type NavProps = {
  /** Na página inicial os links são âncoras (#projetos); nas outras páginas voltam para ela (/#projetos). */
  home?: boolean;
  /** Para onde o link "Pular para o conteúdo" leva. */
  skipTo: string;
};

export default function Nav({ home = false, skipTo }: NavProps) {
  const at = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href={`#${skipTo}`}>
          Pular para o conteúdo
        </a>
        <a className="nav__logo" href={home ? "#top" : "/"}>
          <LogoMark />
          Gabriel Hanel
        </a>
        <nav className="nav__links" aria-label="Principal">
          <div className="nav__item">
            <a className="nav__link" href={at("experiencia")}>Experiência</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={at("projetos")}>
              Projetos <Chevron />
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Apps mobile</p>
                  <a href={at("projetos")}>Global Imports<span>Catálogo e compra de carros</span></a>
                  <a href={at("projetos")}>Rodômetro<span>Média de consumo em km/L</span></a>
                  <a href={at("projetos")}>Holocron Archives<span>Personagens de Star Wars</span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Interfaces</p>
                  <a href={at("designs")}>Foco Cartuchos<span>Redesign do site da loja</span></a>
                  <a href={at("designs")}>Pão do Fred<span>App de uma padaria</span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Com IA</p>
                  <a href={at("ia")}>Jarvis<span>Assistente de voz no PC</span></a>
                  <a href={at("ia")}>JobInsight<span>Requisitos mais pedidos</span></a>
                  <a href={at("naco")}>NɅCO<span>Pedidos de comida, em andamento</span></a>
                </div>
                <a className="menu-card span-3" href={at("projetos")}>
                  <div className="panel">
                    <img className="frame__img" src="/img/celulares.png" alt="Telas do Rodômetro e do Global Imports em dois celulares" width="392" height="364" loading="lazy" />
                  </div>
                  <span className="t-card">Rodômetro e Global Imports</span>
                  <span className="t-small muted">React Native com Expo</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={at("designs")}>Designs</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={at("formacao")}>Formação</a>
          </div>
          {/* BLOG: ligue quando publicar o primeiro artigo (src/data/posts.ts)
          <div className="nav__item">
            <a className="nav__link" href="/blog">Blog</a>
          </div>
          */}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={site.email}>Enviar e-mail</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}
