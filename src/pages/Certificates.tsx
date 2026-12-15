import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useKit, usePageMeta } from "../components/useKit";
import { certificates } from "../data/certificates";

export default function Certificates() {
  usePageMeta(
    "Certificados de Gabriel Hanel",
    "Os certificados de Gabriel Hanel: as qualificações de Ciência da Computação na ATITUS, AWS Academy, Udemy e Curso em Vídeo."
  );
  useKit();

  const withImage = certificates.filter((c) => c.image);
  const withoutImage = certificates.filter((c) => !c.image);

  return (
    <>
      <Nav skipTo="conteudo" />
      <main id="conteudo">
        <article className="post" aria-labelledby="cert-h">
          <div className="wrap">
            <header className="post__head">
              <a className="link" href="/#formacao">Formação</a>
              <h1 id="cert-h">Certificados</h1>
              <p className="t-lead">
                As qualificações do curso de Ciência da Computação na ATITUS e os cursos que fiz por fora. Cada imagem
                abre em tamanho real.
              </p>
            </header>
            <div className="grid certs">
              {withImage.map(({ title, facts, image }) => (
                <a className="tile span-4" href={image!.src} key={title}>
                  <div className="tile__media">
                    <img src={image!.small} alt={image!.alt} width={image!.width} height={image!.height} loading="lazy" />
                  </div>
                  <div className="tile__head">
                    <h2>{title}</h2>
                  </div>
                  <p className="tile__facts">{facts}</p>
                </a>
              ))}
            </div>
            {withoutImage.length > 0 && (
              <ul className="rows certs-rows">
                {withoutImage.map(({ title, facts, issuer }) => (
                  <li key={title}>
                    <span className="rows__name">{title}</span>
                    <p>{facts}</p>
                    <span className="rows__value">{issuer}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
