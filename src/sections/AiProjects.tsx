import type { CSSProperties } from "react";
import { aiProjects } from "../data/projects";

/*
  Projetos com IA: uma grade. Um projeto novo é um item a mais em src/data/projects.ts.
  Com 3 projetos ficam três por linha, numa tela; com 2 ou 4, dois por linha (4 ocupam duas telas).
  Ao adicionar projetos, revise o título e a frase abaixo.
*/
export default function AiProjects() {
  const span = aiProjects.length === 3 ? 4 : 6;
  const rows = Math.ceil(aiProjects.length / (12 / span));
  const height = { "--h": rows > 1 ? 2 : 1 } as CSSProperties;

  return (
    <section className="section" id="ia" style={height} aria-labelledby="ia-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="ia-h">Jarvis, JobInsight e Scriptorium: projetos com IA e vibe coding</h2>
          <p>Três projetos em que usei IA para programar e treinar engenharia de prompt: dois em Python e um em JavaScript.</p>
        </div>
        <div className="grid">
          {aiProjects.map((project) => (
            <a className={`tile tile--wide span-${span}`} href={project.href} key={project.title}>
              <div className="tile__media">
                <img
                  src={project.image.src}
                  srcSet={`${project.image.small} ${project.image.smallWidth}w, ${project.image.src} ${project.image.width}w`}
                  sizes={span === 4 ? "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" : "(min-width: 1024px) 45vw, 90vw"}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  loading="lazy"
                />
              </div>
              <div className="tile__head">
                <h3>{project.title}</h3>
                <span className="tile__price">{project.language}</span>
              </div>
              <p>{project.description}</p>
              <span className="link">{project.linkLabel}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
