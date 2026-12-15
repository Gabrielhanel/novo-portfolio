import { site } from "../data/site";
import { Arrow, LogoMark } from "./Icons";

type FooterProps = { home?: boolean };

export default function Footer({ home = false }: FooterProps) {
  const at = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Vagas de automação de testes e de desenvolvimento mobile</h2>
            <p className="t-small muted">
              Procuro oportunidades como Automatizador de Testes e em desenvolvimento mobile. Respondo por e-mail e pelo{" "}
              <a className="link" href={site.linkedin}>LinkedIn</a>.
            </p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href={site.email}>
            Enviar e-mail
            <Arrow />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href={home ? "#top" : "/"}>
                <LogoMark inverse />
                Gabriel Hanel
              </a>
              <p className="footer__lede">Automatizador de Testes na Spread e desenvolvedor de apps em React Native.</p>
            </div>
            <div className="span-2 footer__col">
              <h3>Projetos</h3>
              <ul>
                <li><a href={at("projetos")}>Apps mobile</a></li>
                <li><a href={at("ia")}>Com IA</a></li>
                <li><a href={at("naco")}>NɅCO</a></li>
                <li><a href={at("designs")}>Designs</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Trajetória</h3>
              <ul>
                <li><a href={at("experiencia")}>Experiência</a></li>
                <li><a href={at("formacao")}>Formação</a></li>
                <li><a href="/certificados">Certificados</a></li>
                {/* BLOG: ligue quando publicar o primeiro artigo
                <li><a href="/blog">Blog</a></li>
                */}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Perfis</h3>
              <ul>
                <li><a href={site.linkedin}>LinkedIn</a></li>
                <li><a href={site.github}>GitHub</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Arquivos</h3>
              <ul>
                <li><a href={site.resume}>Currículo em PDF</a></li>
                <li><a href={site.whatsapp}>WhatsApp</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; {new Date().getFullYear()} Gabriel Hanel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
