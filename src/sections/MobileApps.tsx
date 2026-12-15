import type { CSSProperties } from "react";
import { mobileApps } from "../data/projects";

const countWord = ["", "Um", "Dois", "Três", "Quatro"];

/*
  A seção em que a tela do app troca ao rolar (o kit chama de pinned-chapters).
  Cada app de src/data/projects.ts vira um passo; o kit funciona com 2 a 4 passos.
*/
export default function MobileApps() {
  const apps = mobileApps.slice(0, 4);
  const heights = { "--h": 2, "--hm": 2 } as CSSProperties;

  return (
    <section className="section ground-inverse" id="projetos" style={heights} data-moment="pinned-chapters" aria-labelledby="proj-h">
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="proj-h">{countWord[apps.length]} apps em React Native e Expo</h2>
          <ol className="mo-pc__steps">
            {apps.map((app) => (
              <li className="mo-pc__step" key={app.title}>
                <h3>{app.title}</h3>
                <p>{app.description}</p>
                <figure className="mo-pc__visual">
                  <img
                    src={app.image.src}
                    srcSet={`${app.image.small} 600w, ${app.image.src} 1200w`}
                    sizes="(min-width: 1024px) 50vw, 90vw"
                    alt={app.image.alt}
                    width="1200"
                    height="900"
                    loading="lazy"
                    style={{ objectFit: "contain", background: "#212d37" }}
                  />
                </figure>
                <div className="step-links">
                  <a className="link" href={app.github}>Código no GitHub</a>
                  {app.figma && <a className="link" href={app.figma}>Protótipo no Figma</a>}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame"></div>
      </div>
    </section>
  );
}
